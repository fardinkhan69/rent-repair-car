import type { IncomingHttpHeaders } from "node:http";

import { betterAuth } from "better-auth";
import { fromNodeHeaders, toNodeHandler } from "better-auth/node";
import { eq } from "drizzle-orm";

import { getDb, getPool, users, userRoles } from "../db";
import { env, hasAuthSecret, hasDatabaseUrl } from "./env";

const ADMIN_EMAIL = "fardinofficial69@gmail.com";

export interface BetterAuthRuntimeConfig {
  cookieName: string;
  apiOrigin: string;
  clientOrigin: string;
  authSecret: string;
}

export const getBetterAuthRuntimeConfig = (): BetterAuthRuntimeConfig => {
  return {
    cookieName: env.authCookieName,
    apiOrigin: env.apiOrigin,
    clientOrigin: env.clientOrigin,
    authSecret: env.authSecret,
  };
};

export const assertAuthPrerequisites = (): void => {
  if (!hasDatabaseUrl()) {
    throw new Error("DATABASE_URL is required before enabling authentication routes.");
  }

  if (!hasAuthSecret()) {
    throw new Error("BETTER_AUTH_SECRET is required before enabling authentication routes.");
  }
};

assertAuthPrerequisites();

const socialProviders = {
  ...(env.googleClientId && env.googleClientSecret
    ? {
        google: {
          clientId: env.googleClientId,
          clientSecret: env.googleClientSecret,
          prompt: "select_account" as const,
        },
      }
    : {}),
  ...(env.facebookClientId && env.facebookClientSecret
    ? {
        facebook: {
          clientId: env.facebookClientId,
          clientSecret: env.facebookClientSecret,
          ...(env.facebookConfigId ? { configId: env.facebookConfigId } : {}),
        },
      }
    : {}),
};

export const auth = betterAuth({
  secret: env.authSecret,
  baseURL: env.apiOrigin,
  basePath: "/api/auth",
  trustedOrigins: [env.clientOrigin, env.apiOrigin],
  database: getPool(),
  emailAndPassword: {
    enabled: true,
  },
  ...(Object.keys(socialProviders).length > 0 ? { socialProviders } : {}),
  databaseHooks: {
    user: {
      create: {
        after: async (user) => {
          try {
            const db = getDb();

            // Check if platform user already exists (e.g. from seed data)
            const existing = await db
              .select({ id: users.id })
              .from(users)
              .where(eq(users.email, user.email))
              .limit(1);

            if (existing.length === 0) {
              // Create the platform user
              await db.insert(users).values({
                name: user.name,
                email: user.email,
                imageUrl: user.image ?? null,
              });
            }

            // Assign ADMIN role if this is the admin email
            if (user.email === ADMIN_EMAIL) {
              const [platformUser] = await db
                .select({ id: users.id })
                .from(users)
                .where(eq(users.email, user.email))
                .limit(1);

              if (platformUser) {
                const existingRole = await db
                  .select({ role: userRoles.role })
                  .from(userRoles)
                  .where(eq(userRoles.userId, platformUser.id));

                if (!existingRole.some((r) => r.role === "ADMIN")) {
                  await db.insert(userRoles).values({
                    userId: platformUser.id,
                    role: "ADMIN",
                  });
                  console.log(`[Auth Hook] ADMIN role assigned to ${user.email}`);
                }
              }
            }
          } catch (error) {
            console.error("[Auth Hook] Failed to sync platform user:", error);
          }
        },
      },
    },
  },
});

export const authNodeHandler = toNodeHandler(auth);

export const getSessionFromHeaders = async (headers: IncomingHttpHeaders) => {
  return auth.api.getSession({
    headers: fromNodeHeaders(headers),
  });
};
