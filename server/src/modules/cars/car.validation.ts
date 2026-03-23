import { z } from "zod";

import { AppError } from "../../lib/errors";

/**
 * Zod schemas define the shape and constraints of car request payloads.
 * `parseXxxInput` helpers call `.parse()` which throws on invalid data —
 * this error is caught by `asyncHandler` and forwarded to the global error handler.
 */
export const CreateCarSchema = z.object({
  title: z.string().min(1, "Title is required"),
  brand: z.string().min(1, "Brand is required"),
  model: z.string().min(1, "Model is required"),
  year: z.number().int().min(1900).max(new Date().getFullYear() + 1),
  transmission: z.enum(["automatic", "manual"]),
  fuelType: z.enum(["petrol", "diesel", "electric", "hybrid", "cng"]),
  seatCount: z.number().int().min(1).max(50),
  locationDivision: z.string().min(1, "Location division is required"),
  locationDistrict: z.string().min(1, "Location district is required"),
  locationArea: z.string().min(1, "Location area is required"),
  dailyRate: z.number().positive("Daily rate must be positive"),
  description: z.string().optional(),
});

export const UpdateCarSchema = CreateCarSchema.partial().extend({
  isActive: z.boolean().optional(),
});

export type CreateCarInput = z.infer<typeof CreateCarSchema>;
export type UpdateCarInput = z.infer<typeof UpdateCarSchema>;

const zodToAppError = (err: z.ZodError): AppError => {
  const messages = err.issues.map((issue: z.ZodIssue) => `${issue.path.join(".")}: ${issue.message}`);
  return new AppError(400, "VALIDATION_ERROR", "Request validation failed.", messages);
};

export function parseCreateCarInput(input: unknown): CreateCarInput {
  const result = CreateCarSchema.safeParse(input);
  if (!result.success) throw zodToAppError(result.error);
  return result.data;
}

export function parseUpdateCarInput(input: unknown): UpdateCarInput {
  const result = UpdateCarSchema.safeParse(input);
  if (!result.success) throw zodToAppError(result.error);
  return result.data;
}

