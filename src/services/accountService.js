const NOTIF_KEY = "doctor.notification.prefs.v1";

export const getNotificationPrefs = () => {
  try {
    const raw = localStorage.getItem(NOTIF_KEY);
    if (!raw) return { appointments: true, criticalAlerts: true };
    return JSON.parse(raw);
  } catch (err) {
    console.error("Failed to read notification prefs", err);
    return { appointments: true, criticalAlerts: true };
  }
};

export const setNotificationPrefs = (prefs) => {
  try {
    localStorage.setItem(NOTIF_KEY, JSON.stringify(prefs));
    return prefs;
  } catch (err) {
    console.error("Failed to save notification prefs", err);
    throw err;
  }
};

export default { getNotificationPrefs, setNotificationPrefs };
