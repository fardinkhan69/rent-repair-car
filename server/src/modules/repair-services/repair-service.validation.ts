export type CreateRepairServiceInput = {
  repairShopId: string;
  name: string;
  description?: string;
  basePriceEstimate?: number;
  estimatedDurationHours?: number;
};

export type UpdateRepairServiceInput = Partial<CreateRepairServiceInput> & { isActive?: boolean };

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

export const validateCreateRepairService = (input: unknown): ValidationResult<CreateRepairServiceInput> => {
  if (!isObject(input)) return { success: false, errors: ['Request body must be an object'] };

  const errors: string[] = [];
  const repairShopId = readString(input.repairShopId, 'repairShopId', errors);
  const name = readString(input.name, 'name', errors);
  const description = readString(input.description, 'description', errors, true);
  const basePriceEstimate = readNumber(input.basePriceEstimate, 'basePriceEstimate', errors, true);
  const estimatedDurationHours = readNumber(input.estimatedDurationHours, 'estimatedDurationHours', errors, true);

  if (errors.length > 0 || !repairShopId || !name) return { success: false, errors };
  return { success: true, data: { repairShopId, name, description, basePriceEstimate, estimatedDurationHours } };
};

export const validateUpdateRepairService = (input: unknown): ValidationResult<UpdateRepairServiceInput> => {
  if (!isObject(input)) return { success: false, errors: ['Request body must be an object'] };

  const errors: string[] = [];
  const data: UpdateRepairServiceInput = {};

  const repairShopId = readString(input.repairShopId, 'repairShopId', errors, true);
  const name = readString(input.name, 'name', errors, true);
  const description = readString(input.description, 'description', errors, true);
  const basePriceEstimate = readNumber(input.basePriceEstimate, 'basePriceEstimate', errors, true);
  const estimatedDurationHours = readNumber(input.estimatedDurationHours, 'estimatedDurationHours', errors, true);

  if (repairShopId !== undefined) data.repairShopId = repairShopId;
  if (name !== undefined) data.name = name;
  if (description !== undefined) data.description = description;
  if (basePriceEstimate !== undefined) data.basePriceEstimate = basePriceEstimate;
  if (estimatedDurationHours !== undefined) data.estimatedDurationHours = estimatedDurationHours;

  if ('isActive' in input && typeof input.isActive === 'boolean') data.isActive = input.isActive;
  else if ('isActive' in input) errors.push('isActive must be a boolean');

  if (errors.length > 0) return { success: false, errors };
  return { success: true, data };
};

export const validateRepairServiceId = (input: unknown): ValidationResult<{ repairServiceId: string }> => {
  if (!isObject(input)) return { success: false, errors: ['Request body must be an object'] };
  const errors: string[] = [];
  const repairServiceId = readString(input.repairServiceId, 'repairServiceId', errors);
  if (errors.length > 0 || !repairServiceId) return { success: false, errors };
  return { success: true, data: { repairServiceId } };
};
