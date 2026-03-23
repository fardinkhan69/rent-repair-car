import type { NextFunction, Request, Response } from "express";

type LogLevel = "info" | "warn" | "error";

const stamp = (): string => new Date().toISOString();

const log = (level: LogLevel, message: string, meta?: unknown) => {
  const payload = meta === undefined ? [message] : [message, meta];

  if (level === "error") {
    console.error(stamp(), `[${level}]`, ...payload);
    return;
  }

  if (level === "warn") {
    console.warn(stamp(), `[${level}]`, ...payload);
    return;
  }

  console.log(stamp(), `[${level}]`, ...payload);
};

export const logger = {
  info: (message: string, meta?: unknown) => log("info", message, meta),
  warn: (message: string, meta?: unknown) => log("warn", message, meta),
  error: (message: string, meta?: unknown) => log("error", message, meta),
};

/**
 * Express middleware that logs every HTTP request with method, URL, status
 * code, and response time in milliseconds.
 */
export const httpLogger = (req: Request, res: Response, next: NextFunction): void => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    const level: LogLevel = res.statusCode >= 500 ? "error" : res.statusCode >= 400 ? "warn" : "info";
    log(level, `${req.method} ${req.originalUrl} ${res.statusCode} — ${duration}ms`, {
      ip: req.ip,
      userAgent: req.headers["user-agent"],
    });
  });

  next();
};

