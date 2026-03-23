import type { NextFunction, Request, Response, RequestHandler } from "express";

import { env } from "./env";

const allowedOrigins = new Set([env.clientOrigin, env.apiOrigin]);

const setCorsHeaders = (req: Request, res: Response) => {
  const origin = req.headers.origin;
  const allowOrigin = origin && allowedOrigins.has(origin) ? origin : env.clientOrigin;

  res.setHeader("Access-Control-Allow-Origin", allowOrigin);
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Request-Id");
  res.setHeader("Vary", "Origin");
};

export const createCorsMiddleware = (): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    setCorsHeaders(req, res);

    if (req.method === "OPTIONS") {
      res.sendStatus(204);
      return;
    }

    next();
  };
};

