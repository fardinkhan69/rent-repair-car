export type CreateRepairBookingInput = {
  repairShopId: string;
  serviceId?: string;
  vehicleName: string;
  vehicleRegistrationNumber?: string;
  requestedDate: string;
  requestedTime: string;
  customerProblemNote?: string;
};

export type UpdateRepairBookingInput = Partial<CreateRepairBookingInput> & {
  status?: 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED' | 'IN_PROGRESS' | 'READY_FOR_PICKUP' | 'COMPLETED';
  estimatedPrice?: number;
  rejectionReason?: string;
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

const isStatus = (value: unknown): value is UpdateRepairBookingInput['status'] =>
  value === 'PENDING' ||
  value === 'APPROVED' ||
  value === 'REJECTED' ||
  value === 'CANCELLED' ||
  value === 'IN_PROGRESS' ||
  value === 'READY_FOR_PICKUP' ||
  value === 'COMPLETED';

export const validateCreateRepairBooking = (input: unknown): ValidationResult<CreateRepairBookingInput> => {
  if (!isObject(input)) return { success: false, errors: ['Request body must be an object'] };
  const errors: string[] = [];
  const repairShopId = readString(input.repairShopId, 'repairShopId', errors);
  const serviceId = readString(input.serviceId, 'serviceId', errors, true);
  const vehicleName = readString(input.vehicleName, 'vehicleName', errors);
  const vehicleRegistrationNumber = readString(input.vehicleRegistrationNumber, 'vehicleRegistrationNumber', errors, true);
  const requestedDate = readString(input.requestedDate, 'requestedDate', errors);
  const requestedTime = readString(input.requestedTime, 'requestedTime', errors);
  const customerProblemNote = readString(input.customerProblemNote, 'customerProblemNote', errors, true);
  if (errors.length > 0 || !repairShopId || !vehicleName || !requestedDate || !requestedTime) {
    return { success: false, errors };
  }
  return {
    success: true,
    data: { repairShopId, serviceId, vehicleName, vehicleRegistrationNumber, requestedDate, requestedTime, customerProblemNote },
  };
};

export const validateUpdateRepairBooking = (input: unknown): ValidationResult<UpdateRepairBookingInput> => {
  if (!isObject(input)) return { success: false, errors: ['Request body must be an object'] };
  const errors: string[] = [];
  const data: UpdateRepairBookingInput = {};

  const repairShopId = readString(input.repairShopId, 'repairShopId', errors, true);
  const serviceId = readString(input.serviceId, 'serviceId', errors, true);
  const vehicleName = readString(input.vehicleName, 'vehicleName', errors, true);
  const vehicleRegistrationNumber = readString(input.vehicleRegistrationNumber, 'vehicleRegistrationNumber', errors, true);
  const requestedDate = readString(input.requestedDate, 'requestedDate', errors, true);
  const requestedTime = readString(input.requestedTime, 'requestedTime', errors, true);
  const customerProblemNote = readString(input.customerProblemNote, 'customerProblemNote', errors, true);
  const rejectionReason = readString(input.rejectionReason, 'rejectionReason', errors, true);
  const estimatedPrice = readNumber(input.estimatedPrice, 'estimatedPrice', errors, true);

  if (repairShopId !== undefined) data.repairShopId = repairShopId;
  if (serviceId !== undefined) data.serviceId = serviceId;
  if (vehicleName !== undefined) data.vehicleName = vehicleName;
  if (vehicleRegistrationNumber !== undefined) data.vehicleRegistrationNumber = vehicleRegistrationNumber;
  if (requestedDate !== undefined) data.requestedDate = requestedDate;
  if (requestedTime !== undefined) data.requestedTime = requestedTime;
  if (customerProblemNote !== undefined) data.customerProblemNote = customerProblemNote;
  if (rejectionReason !== undefined) data.rejectionReason = rejectionReason;
  if (estimatedPrice !== undefined) data.estimatedPrice = estimatedPrice;
  if ('status' in input && isStatus(input.status)) data.status = input.status;
  else if ('status' in input) errors.push('status is invalid');

  if (errors.length > 0) return { success: false, errors };
  return { success: true, data };
};

export const validateRepairBookingId = (input: unknown): ValidationResult<{ repairBookingId: string }> => {
  if (!isObject(input)) return { success: false, errors: ['Request body must be an object'] };
  const errors: string[] = [];
  const repairBookingId = readString(input.repairBookingId, 'repairBookingId', errors);
  if (errors.length > 0 || !repairBookingId) return { success: false, errors };
  return { success: true, data: { repairBookingId } };
};
