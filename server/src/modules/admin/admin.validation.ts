type ValidationResult<T> = { success: true; data: T } | { success: false; errors: string[] };

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const readString = (value: unknown, field: string, errors: string[]): string | undefined => {
  if (typeof value !== 'string' || value.trim() === '') {
    errors.push(`${field} is required`);
    return undefined;
  }
  return value.trim();
};

export const validateEntityId = (input: unknown, fieldName: string): ValidationResult<{ entityId: string }> => {
  if (!isObject(input)) return { success: false, errors: ['Request body must be an object'] };
  const errors: string[] = [];
  const entityId = readString(input.entityId, fieldName, errors);
  if (errors.length > 0 || !entityId) return { success: false, errors };
  return { success: true, data: { entityId } };
};

export const validateUserId = (input: unknown): ValidationResult<{ userId: string }> => {
  if (!isObject(input)) return { success: false, errors: ['Request body must be an object'] };
  const errors: string[] = [];
  const userId = readString(input.userId, 'userId', errors);
  if (errors.length > 0 || !userId) return { success: false, errors };
  return { success: true, data: { userId } };
};
