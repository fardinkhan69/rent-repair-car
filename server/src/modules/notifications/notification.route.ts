import { Router } from 'express';
import {
  listNotificationsHandler,
  markAllNotificationsAsReadHandler,
  markNotificationAsReadHandler,
} from './notification.controller';

export const notificationRouter = Router();

notificationRouter.get('/', listNotificationsHandler);
notificationRouter.patch('/read-all', markAllNotificationsAsReadHandler);
notificationRouter.patch('/:notificationId/read', markNotificationAsReadHandler);

export default notificationRouter;
