import { Router } from 'express';
import {
  createRepairServiceHandler,
  deactivateRepairServiceHandler,
  getRepairServiceByIdHandler,
  listRepairServicesHandler,
  updateRepairServiceHandler,
} from './repair-service.controller';

export const repairServiceRouter = Router();

repairServiceRouter.get('/', listRepairServicesHandler);
repairServiceRouter.get('/:repairServiceId', getRepairServiceByIdHandler);
repairServiceRouter.post('/', createRepairServiceHandler);
repairServiceRouter.patch('/:repairServiceId', updateRepairServiceHandler);
repairServiceRouter.delete('/:repairServiceId', deactivateRepairServiceHandler);

export default repairServiceRouter;
