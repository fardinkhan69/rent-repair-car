import { randomUUID } from 'node:crypto';
import type { CreateRepairStatusInput, RepairStatusStage } from './repair-status.validation';

export type RepairStatusRecord = {
  id: string;
  repairBookingId: string;
  stage: RepairStatusStage;
  customNote?: string;
  estimateRevision?: number;
  changedByUserId: string;
  createdAt: string;
};

export const listRepairStatusHistory = async (repairBookingId: string): Promise<RepairStatusRecord[]> => {
  // TODO: read the status history for a repair booking.
  void repairBookingId;
  return [];
};

export const createRepairStatus = async (
  input: CreateRepairStatusInput,
  changedByUserId: string,
): Promise<RepairStatusRecord> => {
  // TODO: append the stage change and emit notifications.
  const now = new Date().toISOString();
  return {
    id: randomUUID(),
    ...input,
    changedByUserId,
    createdAt: now,
  };
};
