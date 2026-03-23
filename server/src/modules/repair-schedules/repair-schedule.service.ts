import { randomUUID } from 'node:crypto';
import type { CreateRepairScheduleInput, UpdateRepairScheduleInput } from './repair-schedule.validation';

export type RepairScheduleRecord = {
  id: string;
  repairShopId: string;
  dayOfWeek?: number;
  specificDate?: string;
  openTime: string;
  closeTime: string;
  isClosed: boolean;
  createdAt: string;
  updatedAt: string;
};

export const createRepairSchedule = async (input: CreateRepairScheduleInput): Promise<RepairScheduleRecord> => {
  // TODO: persist the schedule row with Drizzle.
  const now = new Date().toISOString();
  return { id: randomUUID(), ...input, isClosed: input.isClosed ?? false, createdAt: now, updatedAt: now };
};

export const listRepairSchedules = async (repairShopId: string): Promise<RepairScheduleRecord[]> => {
  // TODO: fetch a shop schedule.
  void repairShopId;
  return [];
};

export const updateRepairSchedule = async (
  repairScheduleId: string,
  input: UpdateRepairScheduleInput,
): Promise<RepairScheduleRecord | null> => {
  // TODO: update the schedule row.
  void repairScheduleId;
  void input;
  return null;
};

export const deleteRepairSchedule = async (repairScheduleId: string): Promise<boolean> => {
  // TODO: remove or deactivate the schedule row.
  void repairScheduleId;
  return true;
};
