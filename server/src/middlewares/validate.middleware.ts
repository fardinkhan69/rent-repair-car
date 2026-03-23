import type { NextFunction, Request, RequestHandler, Response } from "express";

import { AppError } from "../lib/errors";

export type ValidationResult<T> =
  | { success: true; data: T }
  | { success: false; errors: string[] };

export type Validator<T> = (input: unknown) => ValidationResult<T>;

type Source = "body" | "query" | "params";

export const validate = <T>(validator: Validator<T>, source: Source = "body"): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = validator(req[source]);

    if (!result.success) {
      next(new AppError(400, "VALIDATION_ERROR", "Request validation failed.", result.errors));
      return;
    }

    (res.locals as Record<string, unknown>).validated = result.data;
    next();
  };
};
