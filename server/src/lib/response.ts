import type { Response } from "express";

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: unknown;
}

export const sendSuccess = <T>(res: Response, data: T, message?: string, status = 200) => {
  return res.status(status).json({
    success: true,
    message,
    data,
  } satisfies ApiResponse<T>);
};

export const sendError = (
  res: Response,
  message: string,
  status = 400,
  errors?: unknown,
) => {
  return res.status(status).json({
    success: false,
    message,
    errors,
  } satisfies ApiResponse<never>);
};

