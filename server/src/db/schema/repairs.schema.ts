import { date, numeric, pgTable, text, time, timestamp, uuid } from "drizzle-orm/pg-core";

import { repairBookingStatusEnum, repairStageEnum } from "./enums";
import { repairServices, repairShops } from "./repair-shops.schema";
import { users } from "./users.schema";

export const repairBookings = pgTable("repair_bookings", {
  id: uuid("id").defaultRandom().primaryKey(),
  repairShopId: uuid("repair_shop_id")
    .notNull()
    .references(() => repairShops.id, { onDelete: "cascade" }),
  serviceId: uuid("service_id").references(() => repairServices.id, { onDelete: "set null" }),
  customerUserId: uuid("customer_user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  vehicleName: text("vehicle_name").notNull(),
  vehicleRegistrationNumber: text("vehicle_registration_number"),
  requestedDate: date("requested_date").notNull(),
  requestedTime: time("requested_time").notNull(),
  customerProblemNote: text("customer_problem_note"),
  estimatedPrice: numeric("estimated_price", { precision: 10, scale: 2 }),
  status: repairBookingStatusEnum("status").notNull(),
  approvedAt: timestamp("approved_at", { mode: "date" }),
  rejectedAt: timestamp("rejected_at", { mode: "date" }),
  completedAt: timestamp("completed_at", { mode: "date" }),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
});

export const repairStatusHistory = pgTable("repair_status_history", {
  id: uuid("id").defaultRandom().primaryKey(),
  repairBookingId: uuid("repair_booking_id")
    .notNull()
    .references(() => repairBookings.id, { onDelete: "cascade" }),
  stage: repairStageEnum("stage").notNull(),
  customNote: text("custom_note"),
  estimateRevision: numeric("estimate_revision", { precision: 10, scale: 2 }),
  changedByUserId: uuid("changed_by_user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});

export const repairBookingNotes = pgTable("repair_booking_notes", {
  id: uuid("id").defaultRandom().primaryKey(),
  repairBookingId: uuid("repair_booking_id")
    .notNull()
    .references(() => repairBookings.id, { onDelete: "cascade" }),
  note: text("note").notNull(),
  createdByUserId: uuid("created_by_user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});

