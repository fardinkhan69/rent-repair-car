import { and, count, desc, eq } from 'drizzle-orm';

import { getDb, rentalBookings, rentalBookingStatusHistory, cars, users } from '../../db';
import { AppError } from '../../lib/errors';
import type { CreateRentalBookingInput } from './rental-booking.validation';

export interface RentalBookingRecord {
  id: string;
  carId: string;
  carTitle: string;
  carBrand: string;
  carModel: string;
  renterUserId: string;
  renterName: string | null;
  ownerUserId: string;
  ownerName: string | null;
  startDate: string;
  endDate: string;
  totalDays: number;
  dailyRateSnapshot: string;
  totalAmountEstimate: string;
  pickupNote: string | null;
  rejectionReason: string | null;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED' | 'COMPLETED';
  approvedAt: Date | null;
  createdAt: Date;
}

export async function createRentalBooking(
  renterUserId: string,
  input: CreateRentalBookingInput,
): Promise<RentalBookingRecord> {
  const db = getDb();

  // Fetch the car to get daily rate and owner
  const [car] = await db
    .select({ id: cars.id, ownerUserId: cars.ownerUserId, dailyRate: cars.dailyRate, title: cars.title, brand: cars.brand, model: cars.model })
    .from(cars)
    .where(and(eq(cars.id, input.carId), eq(cars.isActive, true)))
    .limit(1);

  if (!car) throw new AppError(404, 'NOT_FOUND', 'Car not found or inactive.');
  if (car.ownerUserId === renterUserId) throw new AppError(400, 'BAD_REQUEST', 'You cannot rent your own car.');

  const start = new Date(input.startDate);
  const end = new Date(input.endDate);
  const totalDays = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
  const dailyRate = Number(car.dailyRate);
  const totalAmount = (dailyRate * totalDays).toFixed(2);

  const [created] = await db
    .insert(rentalBookings)
    .values({
      carId: input.carId,
      renterUserId,
      ownerUserId: car.ownerUserId,
      startDate: input.startDate,
      endDate: input.endDate,
      totalDays,
      dailyRateSnapshot: car.dailyRate,
      totalAmountEstimate: totalAmount,
      status: 'PENDING',
      pickupNote: input.pickupNote ?? null,
    })
    .returning();

  return {
    ...created,
    carTitle: car.title,
    carBrand: car.brand,
    carModel: car.model,
    renterName: null,
    ownerName: null,
  };
}

export async function listMyRentalBookings(userId: string): Promise<RentalBookingRecord[]> {
  const db = getDb();
  const ownerAlias = 'owner_user';

  const rows = await db
    .select({
      id: rentalBookings.id,
      carId: rentalBookings.carId,
      carTitle: cars.title,
      carBrand: cars.brand,
      carModel: cars.model,
      renterUserId: rentalBookings.renterUserId,
      ownerUserId: rentalBookings.ownerUserId,
      startDate: rentalBookings.startDate,
      endDate: rentalBookings.endDate,
      totalDays: rentalBookings.totalDays,
      dailyRateSnapshot: rentalBookings.dailyRateSnapshot,
      totalAmountEstimate: rentalBookings.totalAmountEstimate,
      pickupNote: rentalBookings.pickupNote,
      rejectionReason: rentalBookings.rejectionReason,
      status: rentalBookings.status,
      approvedAt: rentalBookings.approvedAt,
      createdAt: rentalBookings.createdAt,
      ownerName: users.name,
    })
    .from(rentalBookings)
    .leftJoin(cars, eq(rentalBookings.carId, cars.id))
    .leftJoin(users, eq(rentalBookings.ownerUserId, users.id))
    .where(eq(rentalBookings.renterUserId, userId))
    .orderBy(desc(rentalBookings.createdAt));

  return rows.map((r) => ({ ...r, renterName: null, carTitle: r.carTitle ?? '', carBrand: r.carBrand ?? '', carModel: r.carModel ?? '' }));
}

export async function listOwnerRentalBookings(ownerUserId: string): Promise<RentalBookingRecord[]> {
  const db = getDb();

  const rows = await db
    .select({
      id: rentalBookings.id,
      carId: rentalBookings.carId,
      carTitle: cars.title,
      carBrand: cars.brand,
      carModel: cars.model,
      renterUserId: rentalBookings.renterUserId,
      renterName: users.name,
      ownerUserId: rentalBookings.ownerUserId,
      startDate: rentalBookings.startDate,
      endDate: rentalBookings.endDate,
      totalDays: rentalBookings.totalDays,
      dailyRateSnapshot: rentalBookings.dailyRateSnapshot,
      totalAmountEstimate: rentalBookings.totalAmountEstimate,
      pickupNote: rentalBookings.pickupNote,
      rejectionReason: rentalBookings.rejectionReason,
      status: rentalBookings.status,
      approvedAt: rentalBookings.approvedAt,
      createdAt: rentalBookings.createdAt,
    })
    .from(rentalBookings)
    .leftJoin(cars, eq(rentalBookings.carId, cars.id))
    .leftJoin(users, eq(rentalBookings.renterUserId, users.id))
    .where(eq(rentalBookings.ownerUserId, ownerUserId))
    .orderBy(desc(rentalBookings.createdAt));

  return rows.map((r) => ({ ...r, ownerName: null, carTitle: r.carTitle ?? '', carBrand: r.carBrand ?? '', carModel: r.carModel ?? '' }));
}

export async function getRentalBooking(bookingId: string): Promise<RentalBookingRecord | null> {
  const db = getDb();
  const [row] = await db
    .select({
      id: rentalBookings.id,
      carId: rentalBookings.carId,
      carTitle: cars.title,
      carBrand: cars.brand,
      carModel: cars.model,
      renterUserId: rentalBookings.renterUserId,
      ownerUserId: rentalBookings.ownerUserId,
      startDate: rentalBookings.startDate,
      endDate: rentalBookings.endDate,
      totalDays: rentalBookings.totalDays,
      dailyRateSnapshot: rentalBookings.dailyRateSnapshot,
      totalAmountEstimate: rentalBookings.totalAmountEstimate,
      pickupNote: rentalBookings.pickupNote,
      rejectionReason: rentalBookings.rejectionReason,
      status: rentalBookings.status,
      approvedAt: rentalBookings.approvedAt,
      createdAt: rentalBookings.createdAt,
    })
    .from(rentalBookings)
    .leftJoin(cars, eq(rentalBookings.carId, cars.id))
    .where(eq(rentalBookings.id, bookingId))
    .limit(1);

  if (!row) return null;
  return { ...row, renterName: null, ownerName: null, carTitle: row.carTitle ?? '', carBrand: row.carBrand ?? '', carModel: row.carModel ?? '' };
}

export async function approveRentalBooking(bookingId: string): Promise<RentalBookingRecord> {
  const db = getDb();
  const [updated] = await db
    .update(rentalBookings)
    .set({ status: 'APPROVED', approvedAt: new Date(), updatedAt: new Date() })
    .where(eq(rentalBookings.id, bookingId))
    .returning();

  if (!updated) throw new AppError(404, 'NOT_FOUND', 'Booking not found.');
  return { ...updated, carTitle: '', carBrand: '', carModel: '', renterName: null, ownerName: null };
}

export async function rejectRentalBooking(bookingId: string, reason?: string): Promise<RentalBookingRecord> {
  const db = getDb();
  const [updated] = await db
    .update(rentalBookings)
    .set({ status: 'REJECTED', rejectionReason: reason ?? null, updatedAt: new Date() })
    .where(eq(rentalBookings.id, bookingId))
    .returning();

  if (!updated) throw new AppError(404, 'NOT_FOUND', 'Booking not found.');
  return { ...updated, carTitle: '', carBrand: '', carModel: '', renterName: null, ownerName: null };
}

export async function cancelRentalBooking(bookingId: string): Promise<RentalBookingRecord> {
  const db = getDb();
  const [updated] = await db
    .update(rentalBookings)
    .set({ status: 'CANCELLED', updatedAt: new Date() })
    .where(eq(rentalBookings.id, bookingId))
    .returning();

  if (!updated) throw new AppError(404, 'NOT_FOUND', 'Booking not found.');
  return { ...updated, carTitle: '', carBrand: '', carModel: '', renterName: null, ownerName: null };
}

export async function listRentalBookingHistory(bookingId: string) {
  const db = getDb();
  return db
    .select({
      status: rentalBookingStatusHistory.status,
      note: rentalBookingStatusHistory.note,
      changedAt: rentalBookingStatusHistory.createdAt,
    })
    .from(rentalBookingStatusHistory)
    .where(eq(rentalBookingStatusHistory.rentalBookingId, bookingId))
    .orderBy(desc(rentalBookingStatusHistory.createdAt));
}
