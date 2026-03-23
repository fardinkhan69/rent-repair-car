import { randomUUID } from 'node:crypto';
import type { CreateRepairServiceInput, UpdateRepairServiceInput } from './repair-service.validation';

export type RepairServiceRecord = {
  id: string;
  repairShopId: string;
  name: string;
  description?: string;
  basePriceEstimate?: number;
  estimatedDurationHours?: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export const createRepairService = async (input: CreateRepairServiceInput): Promise<RepairServiceRecord> => {
  // TODO: persist the repair service with Drizzle.
  const now = new Date().toISOString();
  return { id: randomUUID(), ...input, isActive: true, createdAt: now, updatedAt: now };
};

export const listRepairServices = async (repairShopId: string): Promise<RepairServiceRecord[]> => {
  // TODO: fetch services for a shop.
  void repairShopId;
  return [];
};

export const getRepairServiceById = async (repairServiceId: string): Promise<RepairServiceRecord | null> => {
  // TODO: load a single repair service row.
  void repairServiceId;
  return null;
};

export const updateRepairService = async (
  repairServiceId: string,
  input: UpdateRepairServiceInput,
): Promise<RepairServiceRecord | null> => {
  // TODO: update the repair service row.
  void repairServiceId;
  void input;
  return null;
};

export const deactivateRepairService = async (repairServiceId: string): Promise<boolean> => {
  // TODO: soft-delete or deactivate the repair service.
  void repairServiceId;
  return true;
};
