import { randomUUID } from 'node:crypto';
import type { CreateRepairShopInput, UpdateRepairShopInput } from './repair-shop.validation';

export type RepairShopRecord = {
  id: string;
  name: string;
  email?: string;
  phone: string;
  description?: string;
  division: string;
  district: string;
  area: string;
  addressLine: string;
  verificationStatus: 'PENDING';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export const createRepairShop = async (input: CreateRepairShopInput): Promise<RepairShopRecord> => {
  // TODO: persist the new repair shop with Drizzle and return the saved row.
  const now = new Date().toISOString();
  return {
    id: randomUUID(),
    ...input,
    verificationStatus: 'PENDING',
    isActive: false,
    createdAt: now,
    updatedAt: now,
  };
};

export const listRepairShops = async (): Promise<RepairShopRecord[]> => {
  // TODO: read verified repair shops from PostgreSQL with filters and pagination.
  return [];
};

export const getRepairShopById = async (repairShopId: string): Promise<RepairShopRecord | null> => {
  // TODO: load a single repair shop row by id.
  void repairShopId;
  return null;
};

export const updateRepairShop = async (
  repairShopId: string,
  input: UpdateRepairShopInput,
): Promise<RepairShopRecord | null> => {
  // TODO: update the repair shop row and return the persisted record.
  void repairShopId;
  void input;
  return null;
};

export const deactivateRepairShop = async (repairShopId: string): Promise<boolean> => {
  // TODO: soft-delete or deactivate the repair shop.
  void repairShopId;
  return true;
};
