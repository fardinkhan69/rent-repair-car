type ValidationResult<T> = { success: true; data: T } | { success: false; errors: string[] };

export type CreateUploadRequestInput = {
  fileName: string;
  contentType: string;
  entityType?: string;
};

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

export const validateCreateUploadRequest = (input: unknown): ValidationResult<CreateUploadRequestInput> => {
  if (!isObject(input)) return { success: false, errors: ['Request body must be an object'] };
  const errors: string[] = [];
  const fileName = readString(input.fileName, 'fileName', errors);
  const contentType = readString(input.contentType, 'contentType', errors);
  const entityType = readString(input.entityType, 'entityType', errors, true);
  if (errors.length > 0 || !fileName || !contentType) return { success: false, errors };
  return { success: true, data: { fileName, contentType, entityType } };
};
