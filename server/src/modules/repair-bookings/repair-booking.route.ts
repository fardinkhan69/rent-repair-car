import { Router } from 'express';
import {
  createRepairBookingHandler,
  getRepairBookingByIdHandler,
  listRepairBookingsByCustomerHandler,
  listRepairBookingsByShopHandler,
  updateRepairBookingHandler,
} from './repair-booking.controller';

export const repairBookingRouter = Router();

repairBookingRouter.get('/me', listRepairBookingsByCustomerHandler);
repairBookingRouter.get('/shop', listRepairBookingsByShopHandler);
repairBookingRouter.get('/:repairBookingId', getRepairBookingByIdHandler);
repairBookingRouter.post('/', createRepairBookingHandler);
repairBookingRouter.patch('/:repairBookingId', updateRepairBookingHandler);

export default repairBookingRouter;
