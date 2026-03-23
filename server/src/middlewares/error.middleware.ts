import type { ErrorRequestHandler, RequestHandler } from "express";

import { isDevelopment } from "../config/env";
import { isAppError } from "../lib/errors";
import { logger } from "../lib/logger";
import { sendError } from "../lib/response";

export const notFoundHandler: RequestHandler = (req, res) => {
  return sendError(res, `Route not found: ${req.method} ${req.originalUrl}`, 404);
};

export const errorHandler: ErrorRequestHandler = (
  error: unknown,
  req,
  res,
  _next,
) => {
  if (isAppError(error)) {
    // Log 5xx operational errors; 4xx are expected so skip them
    if (error.statusCode >= 500) {
      logger.error(`[${error.code}] ${error.message}`, { url: req.originalUrl, method: req.method });
    }
    sendError(res, error.message, error.statusCode, error.details);
    return;
  }

  // Unexpected errors — always log the full stack
  logger.error("Unhandled error", {
    message: error instanceof Error ? error.message : String(error),
    stack: error instanceof Error ? error.stack : undefined,
    url: req.originalUrl,
    method: req.method,
  });

  // Never leak internal error details in production
  const message = isDevelopment
    ? (error instanceof Error ? error.message : "Unexpected server error.")
    : "Internal server error.";

  sendError(res, message, 500);
};
