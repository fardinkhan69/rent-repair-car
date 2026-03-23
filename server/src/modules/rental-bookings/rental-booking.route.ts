import { Router } from "express";

import { requireAuth } from "../../middlewares/auth.middleware";
import {
  approveBooking,
  cancelBooking,
  createBooking,
  getBooking,
  getBookingHistory,
  getMyBookings,
  getOwnerBookings,
  rejectBooking,
} from "./rental-booking.controller";

const rentalBookingRouter = Router();

rentalBookingRouter.post("/", requireAuth, createBooking);
rentalBookingRouter.get("/me", requireAuth, getMyBookings);
rentalBookingRouter.get("/owner", requireAuth, getOwnerBookings);
rentalBookingRouter.get("/:bookingId", requireAuth, getBooking);
rentalBookingRouter.patch("/:bookingId/approve", requireAuth, approveBooking);
rentalBookingRouter.patch("/:bookingId/reject", requireAuth, rejectBooking);
rentalBookingRouter.patch("/:bookingId/cancel", requireAuth, cancelBooking);
rentalBookingRouter.get("/:bookingId/history", requireAuth, getBookingHistory);

export default rentalBookingRouter;

