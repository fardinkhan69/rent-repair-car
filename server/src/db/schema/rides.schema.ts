import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  index,
  integer,
  numeric,
  pgTable,
  text,
  time,
  timestamp,
  uuid,
  varchar,
  date,
} from "drizzle-orm/pg-core";

import {
  negotiationActorEnum,
  negotiationMessageStatusEnum,
  rideBookingStatusEnum,
  rideOfferStatusEnum,
} from "./enums";
import { cars } from "./cars.schema";
import { users } from "./users.schema";

export const rideOffers = pgTable(
  "ride_offers",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    driverUserId: uuid("driver_user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    carId: uuid("car_id").references(() => cars.id, { onDelete: "set null" }),
    title: varchar("title", { length: 180 }).notNull(),
    rideDate: date("ride_date").notNull(),
    departureTime: time("departure_time").notNull(),
    originDivision: varchar("origin_division", { length: 80 }).notNull(),
    originDistrict: varchar("origin_district", { length: 80 }).notNull(),
    originArea: varchar("origin_area", { length: 120 }).notNull(),
    originAddress: text("origin_address").notNull(),
    destinationDivision: varchar("destination_division", { length: 80 }).notNull(),
    destinationDistrict: varchar("destination_district", { length: 80 }).notNull(),
    destinationArea: varchar("destination_area", { length: 120 }).notNull(),
    destinationAddress: text("destination_address").notNull(),
    availableSeats: integer("available_seats").notNull(),
    basePricePerSeat: numeric("base_price_per_seat", { precision: 10, scale: 2 }).notNull(),
    negotiationAllowed: boolean("negotiation_allowed").notNull().default(true),
    note: text("note"),
    status: rideOfferStatusEnum("status").notNull(),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
  },
  (table) => [
    index("ride_offers_driver_user_id_idx").on(table.driverUserId),
    index("ride_offers_ride_date_idx").on(table.rideDate),
    index("ride_offers_status_idx").on(table.status),
    check("ride_offers_available_seats_check", sql`${table.availableSeats} > 0`),
    check("ride_offers_base_price_per_seat_check", sql`${table.basePricePerSeat} > 0`),
  ],
);

export const rideBookings = pgTable(
  "ride_bookings",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    rideOfferId: uuid("ride_offer_id")
      .notNull()
      .references(() => rideOffers.id, { onDelete: "cascade" }),
    riderUserId: uuid("rider_user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    driverUserId: uuid("driver_user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    requestedRideDate: date("requested_ride_date").notNull(),
    seatCount: integer("seat_count").notNull(),
    pickupDivision: varchar("pickup_division", { length: 80 }).notNull(),
    pickupDistrict: varchar("pickup_district", { length: 80 }).notNull(),
    pickupArea: varchar("pickup_area", { length: 120 }).notNull(),
    pickupAddress: text("pickup_address").notNull(),
    dropoffDivision: varchar("dropoff_division", { length: 80 }).notNull(),
    dropoffDistrict: varchar("dropoff_district", { length: 80 }).notNull(),
    dropoffArea: varchar("dropoff_area", { length: 120 }).notNull(),
    dropoffAddress: text("dropoff_address").notNull(),
    listedPricePerSeatSnapshot: numeric("listed_price_per_seat_snapshot", {
      precision: 10,
      scale: 2,
    }).notNull(),
    riderInitialOfferTotal: numeric("rider_initial_offer_total", { precision: 10, scale: 2 }),
    latestDriverOfferTotal: numeric("latest_driver_offer_total", { precision: 10, scale: 2 }),
    agreedTotalPrice: numeric("agreed_total_price", { precision: 10, scale: 2 }),
    status: rideBookingStatusEnum("status").notNull(),
    riderNote: text("rider_note"),
    rejectionReason: text("rejection_reason"),
    cancellationReason: text("cancellation_reason"),
    confirmedAt: timestamp("confirmed_at", { mode: "date" }),
    completedAt: timestamp("completed_at", { mode: "date" }),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
  },
  (table) => [
    index("ride_bookings_offer_id_idx").on(table.rideOfferId),
    index("ride_bookings_rider_user_id_idx").on(table.riderUserId),
    index("ride_bookings_driver_user_id_idx").on(table.driverUserId),
    index("ride_bookings_status_idx").on(table.status),
    check("ride_bookings_seat_count_check", sql`${table.seatCount} > 0`),
    check(
      "ride_bookings_listed_price_per_seat_snapshot_check",
      sql`${table.listedPricePerSeatSnapshot} > 0`,
    ),
  ],
);

export const rideBookingNegotiations = pgTable(
  "ride_booking_negotiations",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    rideBookingId: uuid("ride_booking_id")
      .notNull()
      .references(() => rideBookings.id, { onDelete: "cascade" }),
    proposedByUserId: uuid("proposed_by_user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    actor: negotiationActorEnum("actor").notNull(),
    proposedTotalPrice: numeric("proposed_total_price", { precision: 10, scale: 2 }).notNull(),
    message: text("message"),
    status: negotiationMessageStatusEnum("status").notNull(),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  },
  (table) => [
    index("ride_booking_negotiations_booking_id_idx").on(table.rideBookingId),
    check(
      "ride_booking_negotiations_proposed_total_price_check",
      sql`${table.proposedTotalPrice} > 0`,
    ),
  ],
);

export const rideBookingStatusHistory = pgTable(
  "ride_booking_status_history",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    rideBookingId: uuid("ride_booking_id")
      .notNull()
      .references(() => rideBookings.id, { onDelete: "cascade" }),
    status: rideBookingStatusEnum("status").notNull(),
    note: text("note"),
    changedByUserId: uuid("changed_by_user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  },
  (table) => [index("ride_booking_status_history_booking_id_idx").on(table.rideBookingId)],
);
