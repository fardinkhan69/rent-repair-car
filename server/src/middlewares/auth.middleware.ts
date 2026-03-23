import type { NextFunction, Request, RequestHandler, Response } from "express";

import { eq } from "drizzle-orm";

import { getSessionFromHeaders } from "../config/auth";
import { getDb, users, userRoles } from "../db";
import { AppError } from "../lib/errors";

export interface AuthenticatedUser {
  id: string;
  email?: string;
  roles: string[];
}

type BetterAuthSession = Awaited<ReturnType<typeof getSessionFromHeaders>>;

interface SessionLocals {
  session?: BetterAuthSession;
}

declare global {
  namespace Express {
    interface Request {
      authUser?: AuthenticatedUser;
    }
  }
}

export const attachAuthContext: RequestHandler = (req: Request, res: Response, next: NextFunction) => {
  void (async () => {
    const session = await getSessionFromHeaders(req.headers);

    if (session?.user) {
      const db = getDb();

      // Look up the platform user by their auth email
      const platformUser = await db
        .select({ id: users.id })
        .from(users)
        .where(eq(users.email, session.user.email))
        .limit(1)
        .then((rows) => rows[0]);

      // Fetch roles from the user_roles table
      let roles: string[] = [];
      if (platformUser) {
        const roleRows = await db
          .select({ role: userRoles.role })
          .from(userRoles)
          .where(eq(userRoles.userId, platformUser.id));
        roles = roleRows.map((r) => r.role);
      }

      req.authUser = {
        id: platformUser?.id ?? session.user.id,
        email: session.user.email,
        roles,
      };
    }

    (res.locals as SessionLocals).session = session ?? undefined;
    next();
  })().catch(next);
};

export const requireAuth: RequestHandler = (_req: Request, res: Response, next: NextFunction) => {
  const sessionUser = (res.locals as SessionLocals).session?.user;

  if (!sessionUser) {
    next(new AppError(401, "UNAUTHENTICATED", "Authentication is required."));
    return;
  }

  next();
};
