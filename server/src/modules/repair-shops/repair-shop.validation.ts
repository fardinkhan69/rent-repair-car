export type CreateRepairShopInput = {
  name: string;
  email?: string;
  phone: string;
  description?: string;
  division: string;
  district: string;
  area: string;
  addressLine: string;
};

export type UpdateRepairShopInput = Partial<CreateRepairShopInput> & {
  isActive?: boolean;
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

export const validateCreateRepairShop = (input: unknown): ValidationResult<CreateRepairShopInput> => {
  if (!isObject(input)) {
    return { success: false, errors: ['Request body must be an object'] };
  }

  const errors: string[] = [];
  const name = readString(input.name, 'name', errors);
  const phone = readString(input.phone, 'phone', errors);
  const division = readString(input.division, 'division', errors);
  const district = readString(input.district, 'district', errors);
  const area = readString(input.area, 'area', errors);
  const addressLine = readString(input.addressLine, 'addressLine', errors);
  const email = readString(input.email, 'email', errors, true);
  const description = readString(input.description, 'description', errors, true);

  if (errors.length > 0 || !name || !phone || !division || !district || !area || !addressLine) {
    return { success: false, errors };
  }

  return { success: true, data: { name, phone, division, district, area, addressLine, email, description } };
};

export const validateUpdateRepairShop = (input: unknown): ValidationResult<UpdateRepairShopInput> => {
  if (!isObject(input)) {
    return { success: false, errors: ['Request body must be an object'] };
  }

  const errors: string[] = [];
  const data: UpdateRepairShopInput = {};

  const name = readString(input.name, 'name', errors, true);
  const phone = readString(input.phone, 'phone', errors, true);
  const division = readString(input.division, 'division', errors, true);
  const district = readString(input.district, 'district', errors, true);
  const area = readString(input.area, 'area', errors, true);
  const addressLine = readString(input.addressLine, 'addressLine', errors, true);
  const email = readString(input.email, 'email', errors, true);
  const description = readString(input.description, 'description', errors, true);

  if (name !== undefined) data.name = name;
  if (phone !== undefined) data.phone = phone;
  if (division !== undefined) data.division = division;
  if (district !== undefined) data.district = district;
  if (area !== undefined) data.area = area;
  if (addressLine !== undefined) data.addressLine = addressLine;
  if (email !== undefined) data.email = email;
  if (description !== undefined) data.description = description;

  if ('isActive' in input && typeof input.isActive === 'boolean') {
    data.isActive = input.isActive;
  } else if ('isActive' in input) {
    errors.push('isActive must be a boolean');
  }

  if (errors.length > 0) {
    return { success: false, errors };
  }

  return { success: true, data };
};

export type RepairShopIdInput = { repairShopId: string };

export const validateRepairShopId = (input: unknown): ValidationResult<RepairShopIdInput> => {
  if (!isObject(input)) {
    return { success: false, errors: ['Request body must be an object'] };
  }

  const errors: string[] = [];
  const repairShopId = readString(input.repairShopId, 'repairShopId', errors);

  if (errors.length > 0 || !repairShopId) {
    return { success: false, errors };
  }

  return { success: true, data: { repairShopId } };
};
