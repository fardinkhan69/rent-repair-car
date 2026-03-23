import type { NextFunction, Request, RequestHandler, Response } from "express";

import { AppError } from "../lib/errors";

export const requireRole = (...allowedRoles: string[]): RequestHandler => {
  return (req: Request, _res: Response, next: NextFunction) => {
    const userRoles = req.authUser?.roles ?? [];

    if (allowedRoles.length === 0) {
      next();
      return;
    }

    if (!userRoles.some((role) => allowedRoles.includes(role))) {
      next(new AppError(403, "FORBIDDEN", "You do not have access to this resource."));
      return;
    }

    next();
  };
};
