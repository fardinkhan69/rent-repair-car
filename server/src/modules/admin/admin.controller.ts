import type { RequestHandler } from 'express';

import { sendError, sendSuccess } from '../../lib/response';
import {
  getAdminStats,
  listAllRepairShops,
  listAllUsers,
  listCarsForReview,
  listPendingRepairShops,
  listRentalBookingsForReview,
  listRepairBookingsForReview,
  rejectRepairShop,
  suspendCarListing,
  suspendUser,
  verifyRepairShop,
} from './admin.service';
import { validateEntityId, validateUserId } from './admin.validation';

/* ── Stats ─────────────────────────────────────────────────────────────────── */

export const getAdminStatsHandler: RequestHandler = async (_req, res, next) => {
  try {
    const stats = await getAdminStats();
    return sendSuccess(res, stats, 'Admin stats fetched');
  } catch (error) {
    return next(error);
  }
};

/* ── Users ─────────────────────────────────────────────────────────────────── */

export const listUsersHandler: RequestHandler = async (_req, res, next) => {
  try {
    const userList = await listAllUsers();
    return sendSuccess(res, userList, 'Users fetched');
  } catch (error) {
    return next(error);
  }
};

/* ── Repair Shops ──────────────────────────────────────────────────────────── */

export const listPendingRepairShopsHandler: RequestHandler = async (_req, res, next) => {
  try {
    const shops = await listPendingRepairShops();
    return sendSuccess(res, shops, 'Pending repair shops fetched');
  } catch (error) {
    return next(error);
  }
};

export const listAllRepairShopsHandler: RequestHandler = async (_req, res, next) => {
  try {
    const shops = await listAllRepairShops();
    return sendSuccess(res, shops, 'All repair shops fetched');
  } catch (error) {
    return next(error);
  }
};

export const verifyRepairShopHandler: RequestHandler = async (req, res, next) => {
  const result = validateEntityId({ entityId: req.params.shopId }, 'shopId');
  if (!result.success) return sendError(res, 'Validation failed', 400, result.errors);
  try {
    const updated = await verifyRepairShop(result.data.entityId);
    if (!updated) return sendError(res, 'Repair shop not found', 404);
    return sendSuccess(res, { shopId: result.data.entityId }, 'Repair shop verified');
  } catch (error) {
    return next(error);
  }
};

export const rejectRepairShopHandler: RequestHandler = async (req, res, next) => {
  const result = validateEntityId({ entityId: req.params.shopId }, 'shopId');
  if (!result.success) return sendError(res, 'Validation failed', 400, result.errors);
  try {
    const updated = await rejectRepairShop(result.data.entityId);
    if (!updated) return sendError(res, 'Repair shop not found', 404);
    return sendSuccess(res, { shopId: result.data.entityId }, 'Repair shop rejected');
  } catch (error) {
    return next(error);
  }
};

/* ── Cars ───────────────────────────────────────────────────────────────────── */

export const listCarsForReviewHandler: RequestHandler = async (_req, res, next) => {
  try {
    const carList = await listCarsForReview();
    return sendSuccess(res, carList, 'Cars fetched');
  } catch (error) {
    return next(error);
  }
};

export const suspendCarListingHandler: RequestHandler = async (req, res, next) => {
  const result = validateEntityId({ entityId: req.params.carId }, 'carId');
  if (!result.success) return sendError(res, 'Validation failed', 400, result.errors);
  try {
    const updated = await suspendCarListing(result.data.entityId);
    if (!updated) return sendError(res, 'Car listing not found', 404);
    return sendSuccess(res, { carId: result.data.entityId }, 'Car listing suspended');
  } catch (error) {
    return next(error);
  }
};

/* ── Users Moderation ──────────────────────────────────────────────────────── */

export const suspendUserHandler: RequestHandler = async (req, res, next) => {
  const result = validateUserId({ userId: req.params.userId });
  if (!result.success) return sendError(res, 'Validation failed', 400, result.errors);
  try {
    const updated = await suspendUser(result.data.userId);
    if (!updated) return sendError(res, 'User not found', 404);
    return sendSuccess(res, { userId: result.data.userId }, 'User suspended');
  } catch (error) {
    return next(error);
  }
};

/* ── Bookings ──────────────────────────────────────────────────────────────── */

export const listRentalBookingsForReviewHandler: RequestHandler = async (_req, res, next) => {
  try {
    const bookings = await listRentalBookingsForReview();
    return sendSuccess(res, bookings, 'Rental bookings fetched');
  } catch (error) {
    return next(error);
  }
};

export const listRepairBookingsForReviewHandler: RequestHandler = async (_req, res, next) => {
  try {
    const bookings = await listRepairBookingsForReview();
    return sendSuccess(res, bookings, 'Repair bookings fetched');
  } catch (error) {
    return next(error);
  }
};
