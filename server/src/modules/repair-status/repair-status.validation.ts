export type RepairStatusStage =
  | 'BOOKING_CONFIRMED'
  | 'VEHICLE_RECEIVED'
  | 'INSPECTION_COMPLETED'
  | 'REPAIR_IN_PROGRESS'
  | 'READY_FOR_PICKUP'
  | 'COMPLETED';

export type CreateRepairStatusInput = {
  repairBookingId: string;
  stage: RepairStatusStage;
  customNote?: string;
  estimateRevision?: number;
};

type ValidationResult<T> = { success: true; data: T } | { success: false; errors: string[] };

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const readString = (value: unknown, field: string, errors: string[], optional = false): string | undefined => {
  if (value === undefined || value === null || value === '') {
    if (!optional) errors.push(`${field} is required`);
    return undefined;
  }
  if (typeof value !== 'string') {
    errors.push(`${field} must be a string`);
    return undefined;
  }
  return value.trim();
};

const readNumber = (value: unknown, field: string, errors: string[], optional = false): number | undefined => {
  if (value === undefined || value === null || value === '') {
    if (!optional) errors.push(`${field} is required`);
    return undefined;
  }
  if (typeof value !== 'number' || Number.isNaN(value)) {
    errors.push(`${field} must be a number`);
    return undefined;
  }
  return value;
};

const isStage = (value: unknown): value is RepairStatusStage =>
  value === 'BOOKING_CONFIRMED' ||
  value === 'VEHICLE_RECEIVED' ||
  value === 'INSPECTION_COMPLETED' ||
  value === 'REPAIR_IN_PROGRESS' ||
  value === 'READY_FOR_PICKUP' ||
  value === 'COMPLETED';

export const validateCreateRepairStatus = (input: unknown): ValidationResult<CreateRepairStatusInput> => {
  if (!isObject(input)) return { success: false, errors: ['Request body must be an object'] };
  const errors: string[] = [];
  const repairBookingId = readString(input.repairBookingId, 'repairBookingId', errors);
  const customNote = readString(input.customNote, 'customNote', errors, true);
  const estimateRevision = readNumber(input.estimateRevision, 'estimateRevision', errors, true);
  if ('stage' in input && isStage(input.stage)) {
    if (!repairBookingId) return { success: false, errors };
    return { success: true, data: { repairBookingId, stage: input.stage, customNote, estimateRevision } };
  }
  errors.push('stage is invalid');
  return { success: false, errors };
};
