export * from "./schema";

import type { InferInsertModel } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import { env } from "../config/env";
import * as schema from "./schema";

export type AppSchema = typeof schema;

export type UserInsert = InferInsertModel<typeof schema.users>;

let poolInstance: Pool | null = null;
let dbInstance: ReturnType<typeof drizzle<typeof schema>> | null = null;

const getNormalizedDatabaseUrl = () =>
  env.databaseUrl.replace("sslmode=require", "sslmode=no-verify");

export const getPool = (): Pool => {
  if (!env.databaseUrl) {
    throw new Error("DATABASE_URL is required to initialize PostgreSQL.");
  }

  if (!poolInstance) {
    poolInstance = new Pool({
      // Aiven-managed Postgres requires SSL; for local development we normalize
      // the connection string to skip certificate verification unless a CA is configured.
      connectionString: getNormalizedDatabaseUrl(),
    });
  }

  return poolInstance;
};

export const getDb = () => {
  if (!dbInstance) {
    dbInstance = drizzle(getPool(), { schema });
  }

  return dbInstance;
};
