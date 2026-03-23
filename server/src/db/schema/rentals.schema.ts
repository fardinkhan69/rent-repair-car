import { date, integer, numeric, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

import { availabilityStatusEnum, rentalBookingStatusEnum } from "./enums";
import { cars } from "./cars.schema";
import { users } from "./users.schema";

export const carAvailability = pgTable("car_availability", {
  id: uuid("id").defaultRandom().primaryKey(),
  carId: uuid("car_id")
    .notNull()
    .references(() => cars.id, { onDelete: "cascade" }),
  startDate: date("start_date").notNull(),
  endDate: date("end_date").notNull(),
  status: availabilityStatusEnum("status").notNull(),
  note: text("note"),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});

export const rentalBookings = pgTable("rental_bookings", {
  id: uuid("id").defaultRandom().primaryKey(),
  carId: uuid("car_id")
    .notNull()
    .references(() => cars.id, { onDelete: "cascade" }),
  renterUserId: uuid("renter_user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  ownerUserId: uuid("owner_user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  startDate: date("start_date").notNull(),
  endDate: date("end_date").notNull(),
  totalDays: integer("total_days").notNull(),
  dailyRateSnapshot: numeric("daily_rate_snapshot", { precision: 10, scale: 2 }).notNull(),
  totalAmountEstimate: numeric("total_amount_estimate", { precision: 10, scale: 2 }).notNull(),
  status: rentalBookingStatusEnum("status").notNull(),
  pickupNote: text("pickup_note"),
  rejectionReason: text("rejection_reason"),
  approvedAt: timestamp("approved_at", { mode: "date" }),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
});

export const rentalBookingStatusHistory = pgTable("rental_booking_status_history", {
  id: uuid("id").defaultRandom().primaryKey(),
  rentalBookingId: uuid("rental_booking_id")
    .notNull()
    .references(() => rentalBookings.id, { onDelete: "cascade" }),
  status: rentalBookingStatusEnum("status").notNull(),
  note: text("note"),
  changedByUserId: uuid("changed_by_user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});
