export type NotificationRecord = {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  entityType?: string;
  entityId?: string;
  isRead: boolean;
  createdAt: string;
};

export const listNotifications = async (userId: string, unreadOnly = false): Promise<NotificationRecord[]> => {
  // TODO: fetch notifications for the current user.
  void userId;
  void unreadOnly;
  return [];
};

export const markNotificationAsRead = async (notificationId: string, userId: string): Promise<boolean> => {
  // TODO: mark a notification as read.
  void notificationId;
  void userId;
  return true;
};

export const markAllNotificationsAsRead = async (userId: string): Promise<number> => {
  // TODO: bulk update unread notifications.
  void userId;
  return 0;
};
