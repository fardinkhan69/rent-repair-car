import { Router } from 'express';

import { requireAuth } from '../../middlewares/auth.middleware';
import { requireRole } from '../../middlewares/role.middleware';
import {
  getAdminStatsHandler,
  listAllRepairShopsHandler,
  listCarsForReviewHandler,
  listPendingRepairShopsHandler,
  listRepairBookingsForReviewHandler,
  listRentalBookingsForReviewHandler,
  listUsersHandler,
  rejectRepairShopHandler,
  suspendCarListingHandler,
  suspendUserHandler,
  verifyRepairShopHandler,
} from './admin.controller';

export const adminRouter = Router();

// All admin routes require authentication and ADMIN role
adminRouter.use(requireAuth, requireRole('ADMIN'));

adminRouter.get('/stats', getAdminStatsHandler);
adminRouter.get('/users', listUsersHandler);
adminRouter.get('/repair-shops', listAllRepairShopsHandler);
adminRouter.get('/repair-shops/pending', listPendingRepairShopsHandler);
adminRouter.patch('/repair-shops/:shopId/verify', verifyRepairShopHandler);
adminRouter.patch('/repair-shops/:shopId/reject', rejectRepairShopHandler);
adminRouter.get('/cars', listCarsForReviewHandler);
adminRouter.patch('/cars/:carId/suspend', suspendCarListingHandler);
adminRouter.patch('/users/:userId/suspend', suspendUserHandler);
adminRouter.get('/bookings/rentals', listRentalBookingsForReviewHandler);
adminRouter.get('/bookings/repairs', listRepairBookingsForReviewHandler);

export default adminRouter;
