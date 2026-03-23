export type CreateRepairScheduleInput = {
  repairShopId: string;
  dayOfWeek?: number;
  specificDate?: string;
  openTime: string;
  closeTime: string;
  isClosed?: boolean;
};

export type UpdateRepairScheduleInput = Partial<CreateRepairScheduleInput>;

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

export const validateCreateRepairSchedule = (input: unknown): ValidationResult<CreateRepairScheduleInput> => {
  if (!isObject(input)) return { success: false, errors: ['Request body must be an object'] };
  const errors: string[] = [];
  const repairShopId = readString(input.repairShopId, 'repairShopId', errors);
  const openTime = readString(input.openTime, 'openTime', errors);
  const closeTime = readString(input.closeTime, 'closeTime', errors);
  const dayOfWeek = readNumber(input.dayOfWeek, 'dayOfWeek', errors, true);
  const specificDate = readString(input.specificDate, 'specificDate', errors, true);
  const isClosed = typeof input.isClosed === 'boolean' ? input.isClosed : undefined;
  if ('isClosed' in input && typeof input.isClosed !== 'boolean') errors.push('isClosed must be a boolean');
  if (errors.length > 0 || !repairShopId || !openTime || !closeTime) return { success: false, errors };
  return { success: true, data: { repairShopId, dayOfWeek, specificDate, openTime, closeTime, isClosed } };
};

export const validateUpdateRepairSchedule = (input: unknown): ValidationResult<UpdateRepairScheduleInput> => {
  if (!isObject(input)) return { success: false, errors: ['Request body must be an object'] };
  const errors: string[] = [];
  const data: UpdateRepairScheduleInput = {};

  const repairShopId = readString(input.repairShopId, 'repairShopId', errors, true);
  const openTime = readString(input.openTime, 'openTime', errors, true);
  const closeTime = readString(input.closeTime, 'closeTime', errors, true);
  const specificDate = readString(input.specificDate, 'specificDate', errors, true);
  const dayOfWeek = readNumber(input.dayOfWeek, 'dayOfWeek', errors, true);

  if (repairShopId !== undefined) data.repairShopId = repairShopId;
  if (openTime !== undefined) data.openTime = openTime;
  if (closeTime !== undefined) data.closeTime = closeTime;
  if (specificDate !== undefined) data.specificDate = specificDate;
  if (dayOfWeek !== undefined) data.dayOfWeek = dayOfWeek;
  if ('isClosed' in input && typeof input.isClosed === 'boolean') data.isClosed = input.isClosed;
  else if ('isClosed' in input) errors.push('isClosed must be a boolean');

  if (errors.length > 0) return { success: false, errors };
  return { success: true, data };
};

export const validateRepairScheduleId = (input: unknown): ValidationResult<{ repairScheduleId: string }> => {
  if (!isObject(input)) return { success: false, errors: ['Request body must be an object'] };
  const errors: string[] = [];
  const repairScheduleId = readString(input.repairScheduleId, 'repairScheduleId', errors);
  if (errors.length > 0 || !repairScheduleId) return { success: false, errors };
  return { success: true, data: { repairScheduleId } };
};
