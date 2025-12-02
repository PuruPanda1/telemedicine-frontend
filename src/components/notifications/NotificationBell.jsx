import React, { useState } from "react";
import { IconButton, Badge } from "@chakra-ui/react";
import { FiBell } from "react-icons/fi";
import NotificationPanel from "./NotificationPanel";
import useNotifications from "../../hooks/useNotifications";

const NotificationBell = () => {
  const { notifications, markAllRead, markAsRead, unreadCount } = useNotifications();
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const openPanel = () => setIsPanelOpen(true);
  const closePanel = () => setIsPanelOpen(false);

  return (
    <>
      <IconButton
        aria-label="Notifications"
        variant="ghost"
        onClick={openPanel}
        icon={
          <div className="relative">
            <FiBell className="text-lg" />
            {unreadCount > 0 && (
              <Badge
                colorScheme="red"
                borderRadius="full"
                className="absolute -top-2 -right-2"
                fontSize="0.6rem"
              >
                {unreadCount}
              </Badge>
            )}
          </div>
        }
      />

      <NotificationPanel
        isOpen={isPanelOpen}
        onClose={closePanel}
        notifications={notifications}
        onMarkAllRead={() => {
          markAllRead();
          closePanel();
        }}
        onMarkRead={markAsRead}
      />
    </>
  );
};

export default NotificationBell;
