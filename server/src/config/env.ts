import "dotenv/config";

const toNumber = (value: string | undefined, fallback: number): number => {
  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : fallback;
};

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: toNumber(process.env.PORT, 4000),
  clientOrigin: process.env.CLIENT_ORIGIN ?? "http://localhost:3000",
  apiOrigin: process.env.API_ORIGIN ?? "http://localhost:4000",
  databaseUrl: process.env.DATABASE_URL ?? "",
  authSecret: process.env.BETTER_AUTH_SECRET ?? process.env.AUTH_SECRET ?? "",
  authCookieName: process.env.AUTH_COOKIE_NAME ?? "crr_session",
  emailFrom: process.env.EMAIL_FROM ?? "noreply@example.com",
  googleClientId: process.env.GOOGLE_CLIENT_ID ?? "",
  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
  facebookClientId: process.env.FACEBOOK_CLIENT_ID ?? "",
  facebookClientSecret: process.env.FACEBOOK_CLIENT_SECRET ?? "",
  facebookConfigId: process.env.FACEBOOK_CONFIG_ID ?? "",
};

export const isDevelopment = env.nodeEnv === "development";

export const isTest = env.nodeEnv === "test";

export const hasDatabaseUrl = (): boolean => env.databaseUrl.length > 0;

export const hasAuthSecret = (): boolean => env.authSecret.length > 0;
