import type { Request, Response } from "express";

import { asyncHandler } from "../../lib/utils";
import { sendSuccess, sendError } from "../../lib/response";
import {
  approveRentalBooking,
  cancelRentalBooking,
  createRentalBooking,
  getRentalBooking,
  listMyRentalBookings,
  listOwnerRentalBookings,
  listRentalBookingHistory,
  rejectRentalBooking,
} from "./rental-booking.service";
import { parseCreateRentalBookingInput } from "./rental-booking.validation";

export const createBooking = asyncHandler(async (req: Request, res: Response) => {
  const input = parseCreateRentalBookingInput(req.body);
  const booking = await createRentalBooking(req.authUser!.id, input);
  return sendSuccess(res, booking, "Booking created.", 201);
});

export const getMyBookings = asyncHandler(async (req: Request, res: Response) => {
  const bookings = await listMyRentalBookings(req.authUser!.id);
  return sendSuccess(res, bookings);
});

export const getOwnerBookings = asyncHandler(async (req: Request, res: Response) => {
  const bookings = await listOwnerRentalBookings(req.authUser!.id);
  return sendSuccess(res, bookings);
});

export const getBooking = asyncHandler(async (req: Request, res: Response) => {
  const booking = await getRentalBooking(String(req.params.bookingId));

  if (!booking) {
    return sendError(res, "Booking not found", 404);
  }

  return sendSuccess(res, booking);
});

export const approveBooking = asyncHandler(async (req: Request, res: Response) => {
  const booking = await approveRentalBooking(String(req.params.bookingId));
  return sendSuccess(res, booking, "Booking approved.");
});

export const rejectBooking = asyncHandler(async (req: Request, res: Response) => {
  const booking = await rejectRentalBooking(String(req.params.bookingId));
  return sendSuccess(res, booking, "Booking rejected.");
});

export const cancelBooking = asyncHandler(async (req: Request, res: Response) => {
  const booking = await cancelRentalBooking(String(req.params.bookingId));
  return sendSuccess(res, booking, "Booking cancelled.");
});

export const getBookingHistory = asyncHandler(async (req: Request, res: Response) => {
  const history = await listRentalBookingHistory(String(req.params.bookingId));
  return sendSuccess(res, history);
});

