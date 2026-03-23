import { Router } from 'express';
import {
  createRepairScheduleHandler,
  deleteRepairScheduleHandler,
  listRepairSchedulesHandler,
  updateRepairScheduleHandler,
} from './repair-schedule.controller';

export const repairScheduleRouter = Router();

repairScheduleRouter.get('/', listRepairSchedulesHandler);
repairScheduleRouter.post('/', createRepairScheduleHandler);
repairScheduleRouter.patch('/:repairScheduleId', updateRepairScheduleHandler);
repairScheduleRouter.delete('/:repairScheduleId', deleteRepairScheduleHandler);

export default repairScheduleRouter;
