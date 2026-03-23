import type { Request, Response } from 'express';

import { asyncHandler } from '../../lib/utils';
import { sendSuccess, sendError } from '../../lib/response';
import {
  createRepairBooking,
  getRepairBookingById,
  listRepairBookingsByCustomer,
  listRepairBookingsByShop,
  updateRepairBooking,
} from './repair-booking.service';
import {
  validateCreateRepairBooking,
  validateRepairBookingId,
  validateUpdateRepairBooking,
} from './repair-booking.validation';
import { AppError } from '../../lib/errors';

export const createRepairBookingHandler = asyncHandler(async (req: Request, res: Response) => {
  const result = validateCreateRepairBooking(req.body);
  if (!result.success) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Validation failed.', result.errors);
  }
  const booking = await createRepairBooking(req.authUser!.id, result.data);
  return sendSuccess(res, booking, 'Repair booking created', 201);
});

export const listRepairBookingsByCustomerHandler = asyncHandler(async (req: Request, res: Response) => {
  const bookings = await listRepairBookingsByCustomer(req.authUser!.id);
  return sendSuccess(res, bookings, 'Repair bookings fetched');
});

export const listRepairBookingsByShopHandler = asyncHandler(async (req: Request, res: Response) => {
  const repairShopId = String(req.query.repairShopId ?? '');
  const bookings = await listRepairBookingsByShop(repairShopId);
  return sendSuccess(res, bookings, 'Repair bookings fetched');
});

export const getRepairBookingByIdHandler = asyncHandler(async (req: Request, res: Response) => {
  const result = validateRepairBookingId({ repairBookingId: req.params.repairBookingId });
  if (!result.success) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Validation failed.', result.errors);
  }
  const booking = await getRepairBookingById(result.data.repairBookingId);
  if (!booking) return sendError(res, 'Repair booking not found', 404);
  return sendSuccess(res, booking, 'Repair booking fetched');
});

export const updateRepairBookingHandler = asyncHandler(async (req: Request, res: Response) => {
  const params = validateRepairBookingId({ repairBookingId: req.params.repairBookingId });
  const body = validateUpdateRepairBooking(req.body);
  if (!params.success) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Validation failed.', params.errors);
  }
  if (!body.success) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Validation failed.', body.errors);
  }
  const booking = await updateRepairBooking(params.data.repairBookingId, body.data);
  if (!booking) return sendError(res, 'Repair booking not found', 404);
  return sendSuccess(res, booking, 'Repair booking updated');
});

