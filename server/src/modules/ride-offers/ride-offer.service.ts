import { and, count, desc, eq, gte, sql } from 'drizzle-orm';

import { getDb, rideBookings, rideOffers, users } from '../../db';
import { AppError } from '../../lib/errors';

/* ── Types ─────────────────────────────────────────────────────────────────── */

export interface CreateRideOfferInput {
  carId?: string;
  title: string;
  rideDate: string;
  departureTime: string;
  originDivision: string;
  originDistrict: string;
  originArea: string;
  originAddress: string;
  destinationDivision: string;
  destinationDistrict: string;
  destinationArea: string;
  destinationAddress: string;
  availableSeats: number;
  basePricePerSeat: number;
  negotiationAllowed?: boolean;
  note?: string;
}

export type UpdateRideOfferInput = Partial<Omit<CreateRideOfferInput, 'carId'>>;

export interface RideOfferFilters {
  originDivision?: string;
  destinationDivision?: string;
  rideDate?: string;
  page?: number;
  limit?: number;
}

/* ── Public Listing ────────────────────────────────────────────────────────── */

export const listOffersForRiders = async (filters: RideOfferFilters = {}) => {
  const db = getDb();
  const limit = Math.min(filters.limit ?? 20, 50);
  const offset = ((filters.page ?? 1) - 1) * limit;

  const conditions = [eq(rideOffers.status, 'OPEN')];
  if (filters.originDivision) conditions.push(eq(rideOffers.originDivision, filters.originDivision));
  if (filters.destinationDivision) conditions.push(eq(rideOffers.destinationDivision, filters.destinationDivision));
  if (filters.rideDate) conditions.push(eq(rideOffers.rideDate, filters.rideDate));

  const [items, [{ total }]] = await Promise.all([
    db
      .select({
        id: rideOffers.id,
        title: rideOffers.title,
        rideDate: rideOffers.rideDate,
        departureTime: rideOffers.departureTime,
        originDivision: rideOffers.originDivision,
        originDistrict: rideOffers.originDistrict,
        originArea: rideOffers.originArea,
        destinationDivision: rideOffers.destinationDivision,
        destinationDistrict: rideOffers.destinationDistrict,
        destinationArea: rideOffers.destinationArea,
        availableSeats: rideOffers.availableSeats,
        basePricePerSeat: rideOffers.basePricePerSeat,
        negotiationAllowed: rideOffers.negotiationAllowed,
        status: rideOffers.status,
        driverName: users.name,
        createdAt: rideOffers.createdAt,
      })
      .from(rideOffers)
      .leftJoin(users, eq(rideOffers.driverUserId, users.id))
      .where(and(...conditions))
      .orderBy(desc(rideOffers.rideDate))
      .limit(limit)
      .offset(offset),
    db.select({ total: count() }).from(rideOffers).where(and(...conditions)),
  ]);

  return { items, total, page: filters.page ?? 1, limit };
};

/* ── Driver — My Offers ────────────────────────────────────────────────────── */

export const listMyRideOffers = async (driverUserId: string) => {
  const db = getDb();

  return db
    .select({
      id: rideOffers.id,
      title: rideOffers.title,
      rideDate: rideOffers.rideDate,
      departureTime: rideOffers.departureTime,
      originDivision: rideOffers.originDivision,
      originDistrict: rideOffers.originDistrict,
      originArea: rideOffers.originArea,
      destinationDivision: rideOffers.destinationDivision,
      destinationDistrict: rideOffers.destinationDistrict,
      destinationArea: rideOffers.destinationArea,
      availableSeats: rideOffers.availableSeats,
      basePricePerSeat: rideOffers.basePricePerSeat,
      negotiationAllowed: rideOffers.negotiationAllowed,
      note: rideOffers.note,
      status: rideOffers.status,
      createdAt: rideOffers.createdAt,
    })
    .from(rideOffers)
    .where(eq(rideOffers.driverUserId, driverUserId))
    .orderBy(desc(rideOffers.createdAt));
};

export const getDriverStats = async (driverUserId: string) => {
  const db = getDb();
  const today = new Date().toISOString().split('T')[0];

  const [[totalOffers], [totalBookings], [pendingBookings], [upcomingRides]] = await Promise.all([
    db.select({ value: count() }).from(rideOffers).where(eq(rideOffers.driverUserId, driverUserId)),
    db.select({ value: count() }).from(rideBookings).where(eq(rideBookings.driverUserId, driverUserId)),
    db.select({ value: count() }).from(rideBookings).where(
      and(eq(rideBookings.driverUserId, driverUserId), eq(rideBookings.status, 'PENDING'))
    ),
    db.select({ value: count() }).from(rideOffers).where(
      and(
        eq(rideOffers.driverUserId, driverUserId),
        eq(rideOffers.status, 'OPEN'),
        gte(rideOffers.rideDate, today),
      )
    ),
  ]);

  return {
    totalOffers: totalOffers?.value ?? 0,
    totalBookings: totalBookings?.value ?? 0,
    pendingBookings: pendingBookings?.value ?? 0,
    upcomingRides: upcomingRides?.value ?? 0,
  };
};

/* ── Single Offer ──────────────────────────────────────────────────────────── */

export const getRideOfferById = async (offerId: string) => {
  const db = getDb();
  const [offer] = await db
    .select()
    .from(rideOffers)
    .where(eq(rideOffers.id, offerId))
    .limit(1);
  return offer ?? null;
};

/* ── Create ─────────────────────────────────────────────────────────────────── */

export const createRideOffer = async (
  driverUserId: string,
  input: CreateRideOfferInput,
) => {
  const db = getDb();
  const [created] = await db
    .insert(rideOffers)
    .values({
      driverUserId,
      carId: input.carId ?? null,
      title: input.title,
      rideDate: input.rideDate,
      departureTime: input.departureTime,
      originDivision: input.originDivision,
      originDistrict: input.originDistrict,
      originArea: input.originArea,
      originAddress: input.originAddress,
      destinationDivision: input.destinationDivision,
      destinationDistrict: input.destinationDistrict,
      destinationArea: input.destinationArea,
      destinationAddress: input.destinationAddress,
      availableSeats: input.availableSeats,
      basePricePerSeat: String(input.basePricePerSeat),
      negotiationAllowed: input.negotiationAllowed ?? true,
      note: input.note ?? null,
      status: 'OPEN',
    })
    .returning();
  return created;
};

/* ── Update ─────────────────────────────────────────────────────────────────── */

export const updateRideOffer = async (
  offerId: string,
  driverUserId: string,
  input: UpdateRideOfferInput,
) => {
  const db = getDb();
  const existing = await getRideOfferById(offerId);
  if (!existing) throw new AppError(404, 'NOT_FOUND', 'Ride offer not found.');
  if (existing.driverUserId !== driverUserId) throw new AppError(403, 'FORBIDDEN', 'Not your ride offer.');

  const [updated] = await db
    .update(rideOffers)
    .set({
      ...(input.title !== undefined && { title: input.title }),
      ...(input.rideDate !== undefined && { rideDate: input.rideDate }),
      ...(input.departureTime !== undefined && { departureTime: input.departureTime }),
      ...(input.originDivision !== undefined && { originDivision: input.originDivision }),
      ...(input.originDistrict !== undefined && { originDistrict: input.originDistrict }),
      ...(input.originArea !== undefined && { originArea: input.originArea }),
      ...(input.originAddress !== undefined && { originAddress: input.originAddress }),
      ...(input.destinationDivision !== undefined && { destinationDivision: input.destinationDivision }),
      ...(input.destinationDistrict !== undefined && { destinationDistrict: input.destinationDistrict }),
      ...(input.destinationArea !== undefined && { destinationArea: input.destinationArea }),
      ...(input.destinationAddress !== undefined && { destinationAddress: input.destinationAddress }),
      ...(input.availableSeats !== undefined && { availableSeats: input.availableSeats }),
      ...(input.basePricePerSeat !== undefined && { basePricePerSeat: String(input.basePricePerSeat) }),
      ...(input.negotiationAllowed !== undefined && { negotiationAllowed: input.negotiationAllowed }),
      ...(input.note !== undefined && { note: input.note }),
      updatedAt: new Date(),
    })
    .where(eq(rideOffers.id, offerId))
    .returning();
  return updated;
};

/* ── Cancel ─────────────────────────────────────────────────────────────────── */

export const cancelRideOffer = async (offerId: string, driverUserId: string) => {
  const db = getDb();
  const existing = await getRideOfferById(offerId);
  if (!existing) throw new AppError(404, 'NOT_FOUND', 'Ride offer not found.');
  if (existing.driverUserId !== driverUserId) throw new AppError(403, 'FORBIDDEN', 'Not your ride offer.');

  const [updated] = await db
    .update(rideOffers)
    .set({ status: 'CANCELLED', updatedAt: new Date() })
    .where(eq(rideOffers.id, offerId))
    .returning();
  return updated;
};

/* ── Bookings ──────────────────────────────────────────────────────────────── */

export const listBookingsForDriver = async (driverUserId: string) => {
  const db = getDb();

  const riderAlias = sql`rider`;

  return db
    .select({
      id: rideBookings.id,
      rideOfferId: rideBookings.rideOfferId,
      offerTitle: rideOffers.title,
      rideDate: rideBookings.requestedRideDate,
      seatCount: rideBookings.seatCount,
      pickupArea: rideBookings.pickupArea,
      dropoffArea: rideBookings.dropoffArea,
      listedPricePerSeatSnapshot: rideBookings.listedPricePerSeatSnapshot,
      agreedTotalPrice: rideBookings.agreedTotalPrice,
      status: rideBookings.status,
      riderNote: rideBookings.riderNote,
      createdAt: rideBookings.createdAt,
      riderName: sql<string>`rider.name`.as('rider_name'),
      riderEmail: sql<string>`rider.email`.as('rider_email'),
    })
    .from(rideBookings)
    .leftJoin(rideOffers, eq(rideBookings.rideOfferId, rideOffers.id))
    .leftJoin(sql`users as rider`, sql`rider.id = ${rideBookings.riderUserId}`)
    .where(eq(rideBookings.driverUserId, driverUserId))
    .orderBy(desc(rideBookings.createdAt));
};

export const listBookingsForOffer = async (offerId: string, driverUserId: string) => {
  const db = getDb();
  const offer = await getRideOfferById(offerId);
  if (!offer) throw new AppError(404, 'NOT_FOUND', 'Ride offer not found.');
  if (offer.driverUserId !== driverUserId) throw new AppError(403, 'FORBIDDEN', 'Not your ride offer.');

  return db
    .select({
      id: rideBookings.id,
      seatCount: rideBookings.seatCount,
      pickupArea: rideBookings.pickupArea,
      pickupAddress: rideBookings.pickupAddress,
      dropoffArea: rideBookings.dropoffArea,
      dropoffAddress: rideBookings.dropoffAddress,
      listedPricePerSeatSnapshot: rideBookings.listedPricePerSeatSnapshot,
      riderInitialOfferTotal: rideBookings.riderInitialOfferTotal,
      agreedTotalPrice: rideBookings.agreedTotalPrice,
      status: rideBookings.status,
      riderNote: rideBookings.riderNote,
      rejectionReason: rideBookings.rejectionReason,
      createdAt: rideBookings.createdAt,
      riderName: sql<string>`rider.name`.as('rider_name'),
      riderEmail: sql<string>`rider.email`.as('rider_email'),
      riderPhone: sql<string>`rider.phone`.as('rider_phone'),
    })
    .from(rideBookings)
    .leftJoin(sql`users as rider`, sql`rider.id = ${rideBookings.riderUserId}`)
    .where(eq(rideBookings.rideOfferId, offerId))
    .orderBy(desc(rideBookings.createdAt));
};

export const confirmBooking = async (bookingId: string, driverUserId: string) => {
  const db = getDb();
  const [booking] = await db.select().from(rideBookings).where(eq(rideBookings.id, bookingId)).limit(1);
  if (!booking) throw new AppError(404, 'NOT_FOUND', 'Booking not found.');
  if (booking.driverUserId !== driverUserId) throw new AppError(403, 'FORBIDDEN', 'Not your booking.');

  const [updated] = await db
    .update(rideBookings)
    .set({ status: 'CONFIRMED', confirmedAt: new Date(), updatedAt: new Date() })
    .where(eq(rideBookings.id, bookingId))
    .returning();
  return updated;
};

export const rejectBooking = async (bookingId: string, driverUserId: string, reason?: string) => {
  const db = getDb();
  const [booking] = await db.select().from(rideBookings).where(eq(rideBookings.id, bookingId)).limit(1);
  if (!booking) throw new AppError(404, 'NOT_FOUND', 'Booking not found.');
  if (booking.driverUserId !== driverUserId) throw new AppError(403, 'FORBIDDEN', 'Not your booking.');

  const [updated] = await db
    .update(rideBookings)
    .set({ status: 'REJECTED', rejectionReason: reason ?? null, updatedAt: new Date() })
    .where(eq(rideBookings.id, bookingId))
    .returning();
  return updated;
};
