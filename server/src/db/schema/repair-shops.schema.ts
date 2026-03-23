import {
  date,
  boolean,
  integer,
  numeric,
  pgTable,
  time,
  timestamp,
  uuid,
  varchar,
  text,
} from "drizzle-orm/pg-core";

import { verificationStatusEnum } from "./enums";
import { users } from "./users.schema";

export const repairShops = pgTable("repair_shops", {
  id: uuid("id").defaultRandom().primaryKey(),
  ownerUserId: uuid("owner_user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 180 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull().unique(),
  email: varchar("email", { length: 255 }),
  phone: varchar("phone", { length: 32 }).notNull(),
  description: text("description"),
  division: varchar("division", { length: 80 }).notNull(),
  district: varchar("district", { length: 80 }).notNull(),
  area: varchar("area", { length: 120 }).notNull(),
  addressLine: varchar("address_line", { length: 255 }).notNull(),
  verificationStatus: verificationStatusEnum("verification_status").notNull(),
  verificationNote: text("verification_note"),
  isActive: boolean("is_active").notNull().default(false),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
});

export const repairShopImages = pgTable("repair_shop_images", {
  id: uuid("id").defaultRandom().primaryKey(),
  repairShopId: uuid("repair_shop_id")
    .notNull()
    .references(() => repairShops.id, { onDelete: "cascade" }),
  fileUrl: varchar("file_url", { length: 512 }).notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});

export const repairServices = pgTable("repair_services", {
  id: uuid("id").defaultRandom().primaryKey(),
  repairShopId: uuid("repair_shop_id")
    .notNull()
    .references(() => repairShops.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 180 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull(),
  description: text("description"),
  basePriceEstimate: numeric("base_price_estimate", { precision: 10, scale: 2 }),
  estimatedDurationHours: integer("estimated_duration_hours"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
});

export const repairShopSchedules = pgTable("repair_shop_schedules", {
  id: uuid("id").defaultRandom().primaryKey(),
  repairShopId: uuid("repair_shop_id")
    .notNull()
    .references(() => repairShops.id, { onDelete: "cascade" }),
  dayOfWeek: integer("day_of_week"),
  specificDate: date("specific_date"),
  openTime: time("open_time").notNull(),
  closeTime: time("close_time").notNull(),
  isClosed: boolean("is_closed").notNull().default(false),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
});
