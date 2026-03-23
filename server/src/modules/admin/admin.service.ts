import { count, desc, eq, inArray, sql } from 'drizzle-orm';

import {
  cars,
  getDb,
  rentalBookings,
  repairBookings,
  repairShops,
  userRoles,
  users,
} from '../../db';

/* ── Types ────────────────────────────────────────────────────────────────── */

export interface AdminStats {
  totalUsers: number;
  activeCars: number;
  pendingShops: number;
  totalRentalBookings: number;
  totalRepairBookings: number;
}

/* ── Stats ─────────────────────────────────────────────────────────────────── */

export const getAdminStats = async (): Promise<AdminStats> => {
  const db = getDb();

  const [[usersCount], [carsCount], [shopsCount], [rentalCount], [repairCount]] =
    await Promise.all([
      db.select({ value: count() }).from(users),
      db.select({ value: count() }).from(cars).where(eq(cars.isActive, true)),
      db.select({ value: count() }).from(repairShops).where(eq(repairShops.verificationStatus, 'PENDING')),
      db.select({ value: count() }).from(rentalBookings),
      db.select({ value: count() }).from(repairBookings),
    ]);

  return {
    totalUsers: usersCount?.value ?? 0,
    activeCars: carsCount?.value ?? 0,
    pendingShops: shopsCount?.value ?? 0,
    totalRentalBookings: rentalCount?.value ?? 0,
    totalRepairBookings: repairCount?.value ?? 0,
  };
};

/* ── Users ─────────────────────────────────────────────────────────────────── */

export const listAllUsers = async () => {
  const db = getDb();

  const allUsers = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      phone: users.phone,
      imageUrl: users.imageUrl,
      isActive: users.isActive,
      createdAt: users.createdAt,
    })
    .from(users)
    .orderBy(desc(users.createdAt));

  // Fetch roles for each user
  const userIds = allUsers.map((u) => u.id);
  const roles = userIds.length > 0
    ? await db
        .select({ userId: userRoles.userId, role: userRoles.role })
        .from(userRoles)
        .where(inArray(userRoles.userId, userIds))
    : [];

  const rolesMap = new Map<string, string[]>();
  for (const r of roles) {
    const existing = rolesMap.get(r.userId) ?? [];
    existing.push(r.role);
    rolesMap.set(r.userId, existing);
  }

  return allUsers.map((u) => ({
    ...u,
    roles: rolesMap.get(u.id) ?? [],
  }));
};

/* ── Repair Shops ──────────────────────────────────────────────────────────── */

export const listPendingRepairShops = async () => {
  const db = getDb();
  return db
    .select({
      id: repairShops.id,
      name: repairShops.name,
      slug: repairShops.slug,
      email: repairShops.email,
      phone: repairShops.phone,
      division: repairShops.division,
      district: repairShops.district,
      area: repairShops.area,
      verificationStatus: repairShops.verificationStatus,
      verificationNote: repairShops.verificationNote,
      isActive: repairShops.isActive,
      ownerName: users.name,
      ownerEmail: users.email,
      createdAt: repairShops.createdAt,
    })
    .from(repairShops)
    .leftJoin(users, eq(repairShops.ownerUserId, users.id))
    .where(eq(repairShops.verificationStatus, 'PENDING'))
    .orderBy(desc(repairShops.createdAt));
};

export const listAllRepairShops = async () => {
  const db = getDb();
  return db
    .select({
      id: repairShops.id,
      name: repairShops.name,
      slug: repairShops.slug,
      email: repairShops.email,
      phone: repairShops.phone,
      division: repairShops.division,
      district: repairShops.district,
      area: repairShops.area,
      verificationStatus: repairShops.verificationStatus,
      verificationNote: repairShops.verificationNote,
      isActive: repairShops.isActive,
      ownerName: users.name,
      ownerEmail: users.email,
      createdAt: repairShops.createdAt,
    })
    .from(repairShops)
    .leftJoin(users, eq(repairShops.ownerUserId, users.id))
    .orderBy(desc(repairShops.createdAt));
};

export const verifyRepairShop = async (shopId: string): Promise<boolean> => {
  const db = getDb();
  const result = await db
    .update(repairShops)
    .set({ verificationStatus: 'VERIFIED', isActive: true, updatedAt: new Date() })
    .where(eq(repairShops.id, shopId))
    .returning({ id: repairShops.id });
  return result.length > 0;
};

export const rejectRepairShop = async (shopId: string): Promise<boolean> => {
  const db = getDb();
  const result = await db
    .update(repairShops)
    .set({ verificationStatus: 'REJECTED', isActive: false, updatedAt: new Date() })
    .where(eq(repairShops.id, shopId))
    .returning({ id: repairShops.id });
  return result.length > 0;
};

/* ── Cars ───────────────────────────────────────────────────────────────────── */

export const listCarsForReview = async () => {
  const db = getDb();
  return db
    .select({
      id: cars.id,
      title: cars.title,
      slug: cars.slug,
      brand: cars.brand,
      model: cars.model,
      year: cars.year,
      dailyRate: cars.dailyRate,
      locationDivision: cars.locationDivision,
      locationDistrict: cars.locationDistrict,
      isActive: cars.isActive,
      ownerName: users.name,
      ownerEmail: users.email,
      createdAt: cars.createdAt,
    })
    .from(cars)
    .leftJoin(users, eq(cars.ownerUserId, users.id))
    .orderBy(desc(cars.createdAt));
};

export const suspendCarListing = async (carId: string): Promise<boolean> => {
  const db = getDb();
  const result = await db
    .update(cars)
    .set({ isActive: false, updatedAt: new Date() })
    .where(eq(cars.id, carId))
    .returning({ id: cars.id });
  return result.length > 0;
};

/* ── Users Moderation ──────────────────────────────────────────────────────── */

export const suspendUser = async (userId: string): Promise<boolean> => {
  const db = getDb();
  const result = await db
    .update(users)
    .set({ isActive: false, updatedAt: new Date() })
    .where(eq(users.id, userId))
    .returning({ id: users.id });
  return result.length > 0;
};

/* ── Bookings ──────────────────────────────────────────────────────────────── */

export const listRentalBookingsForReview = async () => {
  const db = getDb();

  const renterUser = {
    renterName: sql<string>`renter.name`.as('renter_name'),
    renterEmail: sql<string>`renter.email`.as('renter_email'),
  };
  const ownerUser = {
    ownerName: sql<string>`owner.name`.as('owner_name'),
    ownerEmail: sql<string>`owner.email`.as('owner_email'),
  };

  return db
    .select({
      id: rentalBookings.id,
      carTitle: cars.title,
      startDate: rentalBookings.startDate,
      endDate: rentalBookings.endDate,
      totalDays: rentalBookings.totalDays,
      totalAmountEstimate: rentalBookings.totalAmountEstimate,
      status: rentalBookings.status,
      createdAt: rentalBookings.createdAt,
      ...renterUser,
      ...ownerUser,
    })
    .from(rentalBookings)
    .leftJoin(cars, eq(rentalBookings.carId, cars.id))
    .leftJoin(sql`users as renter`, sql`renter.id = ${rentalBookings.renterUserId}`)
    .leftJoin(sql`users as owner`, sql`owner.id = ${rentalBookings.ownerUserId}`)
    .orderBy(desc(rentalBookings.createdAt));
};

export const listRepairBookingsForReview = async () => {
  const db = getDb();
  return db
    .select({
      id: repairBookings.id,
      vehicleName: repairBookings.vehicleName,
      requestedDate: repairBookings.requestedDate,
      estimatedPrice: repairBookings.estimatedPrice,
      status: repairBookings.status,
      createdAt: repairBookings.createdAt,
      customerName: sql<string>`customer.name`.as('customer_name'),
      customerEmail: sql<string>`customer.email`.as('customer_email'),
      shopName: repairShops.name,
    })
    .from(repairBookings)
    .leftJoin(sql`users as customer`, sql`customer.id = ${repairBookings.customerUserId}`)
    .leftJoin(repairShops, eq(repairBookings.repairShopId, repairShops.id))
    .orderBy(desc(repairBookings.createdAt));
};
