import type { Request, Response } from 'express';

import { asyncHandler } from '../../lib/utils';
import { sendError, sendSuccess } from '../../lib/response';
import {
  cancelRideOffer,
  confirmBooking,
  createRideOffer,
  getDriverStats,
  getRideOfferById,
  listBookingsForDriver,
  listBookingsForOffer,
  listMyRideOffers,
  listOffersForRiders,
  rejectBooking,
  updateRideOffer,
} from './ride-offer.service';
import type { CreateRideOfferInput, RideOfferFilters, UpdateRideOfferInput } from './ride-offer.service';

/* ── Public ─────────────────────────────────────────────────────────────────── */

export const listPublicOffersHandler = asyncHandler(async (req: Request, res: Response) => {
  const filters: RideOfferFilters = {};
  if (typeof req.query.originDivision === 'string') filters.originDivision = req.query.originDivision;
  if (typeof req.query.destinationDivision === 'string') filters.destinationDivision = req.query.destinationDivision;
  if (typeof req.query.rideDate === 'string') filters.rideDate = req.query.rideDate;
  if (typeof req.query.page === 'string') filters.page = parseInt(req.query.page, 10) || 1;
  if (typeof req.query.limit === 'string') filters.limit = parseInt(req.query.limit, 10) || 20;

  const result = await listOffersForRiders(filters);
  return sendSuccess(res, result);
});

export const getOfferHandler = asyncHandler(async (req: Request, res: Response) => {
  const offer = await getRideOfferById(String(req.params.offerId));
  if (!offer) return sendError(res, 'Ride offer not found', 404);
  return sendSuccess(res, offer);
});

/* ── Driver ─────────────────────────────────────────────────────────────────── */

export const getDriverStatsHandler = asyncHandler(async (req: Request, res: Response) => {
  const driverUserId = req.authUser!.id;
  const stats = await getDriverStats(driverUserId);
  return sendSuccess(res, stats);
});

export const listMyOffersHandler = asyncHandler(async (req: Request, res: Response) => {
  const driverUserId = req.authUser!.id;
  const offers = await listMyRideOffers(driverUserId);
  return sendSuccess(res, offers);
});

export const createOfferHandler = asyncHandler(async (req: Request, res: Response) => {
  const driverUserId = req.authUser!.id;
  const input = req.body as CreateRideOfferInput;

  if (!input.title || !input.rideDate || !input.departureTime) {
    return sendError(res, 'title, rideDate, and departureTime are required', 400);
  }
  if (!input.originDivision || !input.originDistrict || !input.originArea || !input.originAddress) {
    return sendError(res, 'All origin fields are required', 400);
  }
  if (!input.destinationDivision || !input.destinationDistrict || !input.destinationArea || !input.destinationAddress) {
    return sendError(res, 'All destination fields are required', 400);
  }
  if (!input.availableSeats || input.availableSeats < 1) {
    return sendError(res, 'availableSeats must be at least 1', 400);
  }
  if (!input.basePricePerSeat || input.basePricePerSeat <= 0) {
    return sendError(res, 'basePricePerSeat must be greater than 0', 400);
  }

  const offer = await createRideOffer(driverUserId, input);
  return sendSuccess(res, offer, 'Ride offer created.', 201);
});

export const updateOfferHandler = asyncHandler(async (req: Request, res: Response) => {
  const driverUserId = req.authUser!.id;
  const input = req.body as UpdateRideOfferInput;
  const offer = await updateRideOffer(String(req.params.offerId), driverUserId, input);
  return sendSuccess(res, offer, 'Ride offer updated.');
});

export const cancelOfferHandler = asyncHandler(async (req: Request, res: Response) => {
  const driverUserId = req.authUser!.id;
  const offer = await cancelRideOffer(String(req.params.offerId), driverUserId);
  return sendSuccess(res, offer, 'Ride offer cancelled.');
});

/* ── Bookings ──────────────────────────────────────────────────────────────── */

export const listAllBookingsHandler = asyncHandler(async (req: Request, res: Response) => {
  const driverUserId = req.authUser!.id;
  const bookings = await listBookingsForDriver(driverUserId);
  return sendSuccess(res, bookings);
});

export const listOfferBookingsHandler = asyncHandler(async (req: Request, res: Response) => {
  const driverUserId = req.authUser!.id;
  const bookings = await listBookingsForOffer(String(req.params.offerId), driverUserId);
  return sendSuccess(res, bookings);
});

export const confirmBookingHandler = asyncHandler(async (req: Request, res: Response) => {
  const driverUserId = req.authUser!.id;
  const booking = await confirmBooking(String(req.params.bookingId), driverUserId);
  return sendSuccess(res, booking, 'Booking confirmed.');
});

export const rejectBookingHandler = asyncHandler(async (req: Request, res: Response) => {
  const driverUserId = req.authUser!.id;
  const reason = typeof req.body?.reason === 'string' ? req.body.reason : undefined;
  const booking = await rejectBooking(String(req.params.bookingId), driverUserId, reason);
  return sendSuccess(res, booking, 'Booking rejected.');
});
