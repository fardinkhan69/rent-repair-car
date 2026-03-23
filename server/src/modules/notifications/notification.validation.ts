export type NotificationQueryInput = {
  unreadOnly?: boolean;
};

type ValidationResult<T> = { success: true; data: T } | { success: false; errors: string[] };

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

export const validateNotificationQuery = (input: unknown): ValidationResult<NotificationQueryInput> => {
  if (!isObject(input)) return { success: true, data: {} };
  if ('unreadOnly' in input && typeof input.unreadOnly !== 'boolean') {
    return { success: false, errors: ['unreadOnly must be a boolean'] };
  }
  return { success: true, data: { unreadOnly: input.unreadOnly as boolean | undefined } };
};

export const validateNotificationId = (input: unknown): ValidationResult<{ notificationId: string }> => {
  if (!isObject(input)) return { success: false, errors: ['Request body must be an object'] };
  if (typeof input.notificationId !== 'string' || input.notificationId.trim() === '') {
    return { success: false, errors: ['notificationId is required'] };
  }
  return { success: true, data: { notificationId: input.notificationId.trim() } };
};
