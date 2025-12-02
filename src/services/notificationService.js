import { mockNotifications } from "../utils/mockData";

export const getNotifications = async () => {
  // real: return apiClient.get("/doctor/notifications");
  return Promise.resolve(mockNotifications);
};

export const markNotificationAsRead = async (id) => {
  // real: return apiClient.patch(`/doctor/notifications/${id}/read`);
  return Promise.resolve({ id, read: true });
};
