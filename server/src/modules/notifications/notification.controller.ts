import type { RequestHandler } from 'express';
import {
  listNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from './notification.service';
import { validateNotificationId, validateNotificationQuery } from './notification.validation';

const sendSuccess = <T>(res: Parameters<RequestHandler>[1], status: number, message: string, data: T) =>
  res.status(status).json({ success: true, message, data });

const sendFailure = (res: Parameters<RequestHandler>[1], status: number, message: string, errors?: string[]) =>
  res.status(status).json({ success: false, message, errors });

export const listNotificationsHandler: RequestHandler = async (req, res, next) => {
  const result = validateNotificationQuery(req.query);
  if (!result.success) return sendFailure(res, 400, 'Validation failed', result.errors);

  try {
    const notifications = await listNotifications('TODO', result.data.unreadOnly);
    return sendSuccess(res, 200, 'Notifications fetched', notifications);
  } catch (error) {
    return next(error);
  }
};

export const markNotificationAsReadHandler: RequestHandler = async (req, res, next) => {
  const result = validateNotificationId({ notificationId: req.params.notificationId });
  if (!result.success) return sendFailure(res, 400, 'Validation failed', result.errors);

  try {
    const updated = await markNotificationAsRead(result.data.notificationId, 'TODO');
    if (!updated) return sendFailure(res, 404, 'Notification not found');
    return sendSuccess(res, 200, 'Notification marked as read', { notificationId: result.data.notificationId });
  } catch (error) {
    return next(error);
  }
};

export const markAllNotificationsAsReadHandler: RequestHandler = async (_req, res, next) => {
  try {
    const count = await markAllNotificationsAsRead('TODO');
    return sendSuccess(res, 200, 'Notifications marked as read', { updatedCount: count });
  } catch (error) {
    return next(error);
  }
};
