import { count, eq } from 'drizzle-orm';

import { getDb, rentalBookings, repairBookings, rideBookings, cars } from '../../db';

export interface UserDashboardStats {
  rentalBookings: number;
  repairBookings: number;
  rideBookings: number;
  listedCars: number;
}

export async function getUserDashboardStats(userId: string): Promise<UserDashboardStats> {
  const db = getDb();

  const [
    [{ value: rentals }],
    [{ value: repairs }],
    [{ value: rides }],
    [{ value: myCars }],
  ] = await Promise.all([
    db.select({ value: count() }).from(rentalBookings).where(eq(rentalBookings.renterUserId, userId)),
    db.select({ value: count() }).from(repairBookings).where(eq(repairBookings.customerUserId, userId)),
    db.select({ value: count() }).from(rideBookings).where(eq(rideBookings.riderUserId, userId)),
    db.select({ value: count() }).from(cars).where(eq(cars.ownerUserId, userId)),
  ]);

  return {
    rentalBookings: rentals ?? 0,
    repairBookings: repairs ?? 0,
    rideBookings: rides ?? 0,
    listedCars: myCars ?? 0,
  };
}
