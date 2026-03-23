import { desc, eq } from 'drizzle-orm';

import { getDb, repairBookings, repairShops, repairServices } from '../../db';
import { AppError } from '../../lib/errors';
import type { CreateRepairBookingInput, UpdateRepairBookingInput } from './repair-booking.validation';

export interface RepairBookingRecord {
  id: string;
  repairShopId: string;
  shopName: string | null;
  serviceId: string | null;
  serviceName: string | null;
  customerUserId: string;
  vehicleName: string;
  vehicleRegistrationNumber: string | null;
  requestedDate: string;
  requestedTime: string;
  customerProblemNote: string | null;
  estimatedPrice: string | null;
  status: string;
  rejectedAt: Date | null;
  approvedAt: Date | null;
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export const createRepairBooking = async (
  customerUserId: string,
  input: CreateRepairBookingInput,
): Promise<RepairBookingRecord> => {
  const db = getDb();

  const [created] = await db
    .insert(repairBookings)
    .values({
      repairShopId: input.repairShopId,
      serviceId: input.serviceId ?? null,
      customerUserId,
      vehicleName: input.vehicleName,
      vehicleRegistrationNumber: input.vehicleRegistrationNumber ?? null,
      requestedDate: input.requestedDate,
      requestedTime: input.requestedTime,
      customerProblemNote: input.customerProblemNote ?? null,
      status: 'PENDING',
    })
    .returning();

  return { ...created, shopName: null, serviceName: null };
};

export const listRepairBookingsByCustomer = async (customerUserId: string): Promise<RepairBookingRecord[]> => {
  const db = getDb();

  const rows = await db
    .select({
      id: repairBookings.id,
      repairShopId: repairBookings.repairShopId,
      shopName: repairShops.name,
      serviceId: repairBookings.serviceId,
      serviceName: repairServices.name,
      customerUserId: repairBookings.customerUserId,
      vehicleName: repairBookings.vehicleName,
      vehicleRegistrationNumber: repairBookings.vehicleRegistrationNumber,
      requestedDate: repairBookings.requestedDate,
      requestedTime: repairBookings.requestedTime,
      customerProblemNote: repairBookings.customerProblemNote,
      estimatedPrice: repairBookings.estimatedPrice,
      status: repairBookings.status,
      rejectedAt: repairBookings.rejectedAt,
      approvedAt: repairBookings.approvedAt,
      completedAt: repairBookings.completedAt,
      createdAt: repairBookings.createdAt,
      updatedAt: repairBookings.updatedAt,
    })
    .from(repairBookings)
    .leftJoin(repairShops, eq(repairBookings.repairShopId, repairShops.id))
    .leftJoin(repairServices, eq(repairBookings.serviceId, repairServices.id))
    .where(eq(repairBookings.customerUserId, customerUserId))
    .orderBy(desc(repairBookings.createdAt));

  return rows;
};

export const listRepairBookingsByShop = async (repairShopId: string): Promise<RepairBookingRecord[]> => {
  const db = getDb();

  const rows = await db
    .select({
      id: repairBookings.id,
      repairShopId: repairBookings.repairShopId,
      shopName: repairShops.name,
      serviceId: repairBookings.serviceId,
      serviceName: repairServices.name,
      customerUserId: repairBookings.customerUserId,
      vehicleName: repairBookings.vehicleName,
      vehicleRegistrationNumber: repairBookings.vehicleRegistrationNumber,
      requestedDate: repairBookings.requestedDate,
      requestedTime: repairBookings.requestedTime,
      customerProblemNote: repairBookings.customerProblemNote,
      estimatedPrice: repairBookings.estimatedPrice,
      status: repairBookings.status,
      rejectedAt: repairBookings.rejectedAt,
      approvedAt: repairBookings.approvedAt,
      completedAt: repairBookings.completedAt,
      createdAt: repairBookings.createdAt,
      updatedAt: repairBookings.updatedAt,
    })
    .from(repairBookings)
    .leftJoin(repairShops, eq(repairBookings.repairShopId, repairShops.id))
    .leftJoin(repairServices, eq(repairBookings.serviceId, repairServices.id))
    .where(eq(repairBookings.repairShopId, repairShopId))
    .orderBy(desc(repairBookings.createdAt));

  return rows;
};

export const getRepairBookingById = async (repairBookingId: string): Promise<RepairBookingRecord | null> => {
  const db = getDb();

  const [row] = await db
    .select({
      id: repairBookings.id,
      repairShopId: repairBookings.repairShopId,
      shopName: repairShops.name,
      serviceId: repairBookings.serviceId,
      serviceName: repairServices.name,
      customerUserId: repairBookings.customerUserId,
      vehicleName: repairBookings.vehicleName,
      vehicleRegistrationNumber: repairBookings.vehicleRegistrationNumber,
      requestedDate: repairBookings.requestedDate,
      requestedTime: repairBookings.requestedTime,
      customerProblemNote: repairBookings.customerProblemNote,
      estimatedPrice: repairBookings.estimatedPrice,
      status: repairBookings.status,
      rejectedAt: repairBookings.rejectedAt,
      approvedAt: repairBookings.approvedAt,
      completedAt: repairBookings.completedAt,
      createdAt: repairBookings.createdAt,
      updatedAt: repairBookings.updatedAt,
    })
    .from(repairBookings)
    .leftJoin(repairShops, eq(repairBookings.repairShopId, repairShops.id))
    .leftJoin(repairServices, eq(repairBookings.serviceId, repairServices.id))
    .where(eq(repairBookings.id, repairBookingId))
    .limit(1);

  return row ?? null;
};

export const updateRepairBooking = async (
  repairBookingId: string,
  input: UpdateRepairBookingInput,
): Promise<RepairBookingRecord | null> => {
  const db = getDb();

  const setFields: Record<string, unknown> = { updatedAt: new Date() };
  if (input.status) setFields.status = input.status;
  if (input.estimatedPrice !== undefined) setFields.estimatedPrice = String(input.estimatedPrice);
  if (input.status === 'APPROVED') setFields.approvedAt = new Date();
  if (input.status === 'REJECTED') setFields.rejectedAt = new Date();
  if (input.status === 'COMPLETED') setFields.completedAt = new Date();

  const [updated] = await db
    .update(repairBookings)
    .set(setFields)
    .where(eq(repairBookings.id, repairBookingId))
    .returning();

  if (!updated) return null;
  return { ...updated, shopName: null, serviceName: null };
};
