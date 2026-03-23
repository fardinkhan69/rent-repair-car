import { Router } from 'express';
import {
  createRepairShopHandler,
  deactivateRepairShopHandler,
  getRepairShopByIdHandler,
  listRepairShopsHandler,
  updateRepairShopHandler,
} from './repair-shop.controller';

export const repairShopRouter = Router();

repairShopRouter.get('/', listRepairShopsHandler);
repairShopRouter.get('/:repairShopId', getRepairShopByIdHandler);
repairShopRouter.post('/', createRepairShopHandler);
repairShopRouter.patch('/:repairShopId', updateRepairShopHandler);
repairShopRouter.delete('/:repairShopId', deactivateRepairShopHandler);

export default repairShopRouter;
