import { z } from "zod";

import { AppError } from "../../lib/errors";

const zodToAppError = (err: z.ZodError): AppError => {
  const messages = err.issues.map((issue: z.ZodIssue) => `${issue.path.join(".")}: ${issue.message}`);
  return new AppError(400, "VALIDATION_ERROR", "Request validation failed.", messages);
};

export const UpdateMeSchema = z.object({
  name: z.string().min(1).optional(),
  phone: z.string().nullable().optional(),
  imageUrl: z.string().url().nullable().optional(),
});

export const AddUserRoleSchema = z.object({
  role: z.enum(["USER", "DRIVER", "CAR_OWNER", "REPAIR_SHOP", "ADMIN"]),
});

export type UpdateMeInput = z.infer<typeof UpdateMeSchema>;
export type AddUserRoleInput = z.infer<typeof AddUserRoleSchema>;

export function parseUpdateMeInput(input: unknown): UpdateMeInput {
  const result = UpdateMeSchema.safeParse(input);
  if (!result.success) throw zodToAppError(result.error);
  return result.data;
}

export function parseAddUserRoleInput(input: unknown): AddUserRoleInput {
  const result = AddUserRoleSchema.safeParse(input);
  if (!result.success) throw zodToAppError(result.error);
  return result.data;
}
