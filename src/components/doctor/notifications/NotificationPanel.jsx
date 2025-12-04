import React from "react";
import {
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  DrawerCloseButton,
  DrawerFooter,
  Button,
  Badge,
} from "@chakra-ui/react";
import {
  FiBell,
  FiAlertCircle,
  FiClock,
  FiUser,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import LevelTag from "../common/Tag";

const NotificationPanel = ({
  isOpen,
  onClose,
  notifications = [],
  onMarkAllRead,
  onMarkRead,
}) => {
  const iconMap = {
    APPOINTMENT: <FiUser className="text-blue-500 text-lg" />,
    ALERT: <FiAlertCircle className="text-red-500 text-lg" />,
    REMINDER: <FiClock className="text-amber-500 text-lg" />,
  };

  const navigate = useNavigate();

  const handleClick = (n) => {
    // Mark read (parent will update state via onMarkRead)
    if (!n.read && typeof onMarkRead === "function") onMarkRead(n.id);

    // Navigate depending on type and available links
    if (n.appointmentId) {
      navigate(`/doctor/appointments?focus=${encodeURIComponent(n.appointmentId)}`);
      onClose();
      return;
    }

    if (n.type === "REMINDER") {
      navigate(`/doctor/records`);
      onClose();
      return;
    }

    // default: open records
    navigate(`/doctor/records`);
    onClose();
  };

  return (
    <Drawer isOpen={isOpen} onClose={onClose} placement="right" size="sm">
      <DrawerOverlay />

      <DrawerContent className="rounded-l-3xl shadow-xl bg-white dark:bg-slate-900">
        <DrawerCloseButton />

        <DrawerHeader className="border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <FiBell className="text-blue-600 dark:text-blue-300 text-xl" />
            <span className="font-semibold text-slate-800 dark:text-slate-100 text-lg">
              Notifications
            </span>
          </div>
        </DrawerHeader>

        <DrawerBody className="p-4 space-y-4">

          {/* Empty State */}
          {notifications.length === 0 && (
            <div className="text-center text-slate-500 dark:text-slate-400 text-sm py-10">
              No new notifications
            </div>
          )}

          {/* Notification Cards */}
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => handleClick(n)}
              className={`flex gap-3 rounded-2xl border p-3 transition-all cursor-pointer ${
                !n.read
                  ? "bg-blue-50 border-blue-200 dark:bg-blue-900/30 dark:border-blue-700"
                  : "bg-white border-slate-200 dark:bg-slate-800 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
              }`}
            >
              {/* ICON */}
              <div className="pt-1">
                {iconMap[n.type] || <FiBell className="text-blue-500 dark:text-blue-300 text-lg" />}
              </div>

              {/* CONTENT */}
              <div className="flex-1">
                <p
                  className={`text-sm font-semibold ${
                    !n.read ? "text-slate-900 dark:text-slate-100" : "text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {/* Message removed */}
                </p>

                {/* Emergency Tag */}
                {n.emergencyLevel && (
                  <div className="mt-1">
                    <LevelTag level={n.emergencyLevel} />
                  </div>
                )}

                <p className="text-xs text-slate-400 dark:text-slate-400 mt-1">{n.createdAt}</p>
              </div>

              {/* UNREAD BADGE */}
              {!n.read && (
                <Badge colorScheme="blue" borderRadius="full" className="self-start">
                  NEW
                </Badge>
              )}
            </div>
          ))}
        </DrawerBody>

        <DrawerFooter className="border-t border-slate-200 dark:border-slate-700">
          <Button variant="ghost" mr={3} onClick={onClose}>
            Close
          </Button>

          <Button
            colorScheme="blue"
            onClick={onMarkAllRead}
            isDisabled={notifications.filter((n) => !n.read).length === 0}
          >
            Mark All Read
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

export default NotificationPanel;
