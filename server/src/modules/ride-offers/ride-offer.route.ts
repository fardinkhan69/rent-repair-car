import { Router } from 'express';

import { requireAuth } from '../../middlewares/auth.middleware';
import {
  cancelOfferHandler,
  confirmBookingHandler,
  createOfferHandler,
  getDriverStatsHandler,
  getOfferHandler,
  listAllBookingsHandler,
  listMyOffersHandler,
  listOfferBookingsHandler,
  listPublicOffersHandler,
  rejectBookingHandler,
  updateOfferHandler,
} from './ride-offer.controller';

export const rideOfferRouter = Router();

// Public
rideOfferRouter.get('/', listPublicOffersHandler);
rideOfferRouter.get('/my', requireAuth, listMyOffersHandler);
rideOfferRouter.get('/my/stats', requireAuth, getDriverStatsHandler);
rideOfferRouter.get('/my/bookings', requireAuth, listAllBookingsHandler);
rideOfferRouter.get('/:offerId', getOfferHandler);

// Driver — offer management
rideOfferRouter.post('/', requireAuth, createOfferHandler);
rideOfferRouter.patch('/:offerId', requireAuth, updateOfferHandler);
rideOfferRouter.delete('/:offerId', requireAuth, cancelOfferHandler);

// Bookings per offer
rideOfferRouter.get('/:offerId/bookings', requireAuth, listOfferBookingsHandler);
rideOfferRouter.patch('/:offerId/bookings/:bookingId/confirm', requireAuth, confirmBookingHandler);
rideOfferRouter.patch('/:offerId/bookings/:bookingId/reject', requireAuth, rejectBookingHandler);

export default rideOfferRouter;
