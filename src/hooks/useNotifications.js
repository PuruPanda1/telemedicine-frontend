import { useEffect, useState, useCallback } from "react";
import { getNotifications, markNotificationAsRead } from "../services/notificationService";

export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getNotifications();
      setNotifications(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Load from localStorage first (persisted read state), fallback to service
    const stored = localStorage.getItem("mockNotifications");
    if (stored) {
      try {
        setNotifications(JSON.parse(stored));
        setLoading(false);
      } catch {
        fetch();
      }
    } else {
      fetch();
    }
  }, [fetch]);

  const markAsRead = async (id) => {
    try {
      await markNotificationAsRead(id);
      setNotifications((prev) => {
        const updated = prev.map((n) => (n.id === id ? { ...n, read: true } : n));
        try {
          localStorage.setItem("mockNotifications", JSON.stringify(updated));
        } catch {
          void 0;
        }
      });
    } catch (err) {
      console.error(err);
    }
  };

  const markAllRead = () => {
    setNotifications((prev) => {
      const updated = prev.map((n) => ({ ...n, read: true }));
      try {
        localStorage.setItem("mockNotifications", JSON.stringify(updated));
      } catch {
        void 0;
      }
    });
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return {
    notifications,
    loading,
    error,
    refresh: fetch,
    markAsRead,
    markAllRead,
    unreadCount,
  };
};

export default useNotifications;
