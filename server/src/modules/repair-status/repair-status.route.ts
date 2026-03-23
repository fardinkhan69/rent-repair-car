import { Router } from 'express';
import { createRepairStatusHandler, listRepairStatusHistoryHandler } from './repair-status.controller';

export const repairStatusRouter = Router();

repairStatusRouter.get('/', listRepairStatusHistoryHandler);
repairStatusRouter.post('/', createRepairStatusHandler);

export default repairStatusRouter;
