import { pgEnum } from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", [
  "USER",
  "DRIVER",
  "CAR_OWNER",
  "REPAIR_SHOP",
  "ADMIN",
]);

export const verificationStatusEnum = pgEnum("verification_status", [
  "PENDING",
  "VERIFIED",
  "REJECTED",
  "SUSPENDED",
]);

export const availabilityStatusEnum = pgEnum("availability_status", ["AVAILABLE", "BLOCKED"]);

export const rentalBookingStatusEnum = pgEnum("rental_booking_status", [
  "PENDING",
  "APPROVED",
  "REJECTED",
  "CANCELLED",
  "COMPLETED",
]);

export const repairBookingStatusEnum = pgEnum("repair_booking_status", [
  "PENDING",
  "APPROVED",
  "REJECTED",
  "CANCELLED",
  "IN_PROGRESS",
  "READY_FOR_PICKUP",
  "COMPLETED",
]);

export const repairStageEnum = pgEnum("repair_stage", [
  "BOOKING_CONFIRMED",
  "VEHICLE_RECEIVED",
  "INSPECTION_COMPLETED",
  "REPAIR_IN_PROGRESS",
  "READY_FOR_PICKUP",
  "COMPLETED",
]);

export const rideOfferStatusEnum = pgEnum("ride_offer_status", [
  "OPEN",
  "FULL",
  "CANCELLED",
  "COMPLETED",
]);

export const rideBookingStatusEnum = pgEnum("ride_booking_status", [
  "PENDING",
  "NEGOTIATING",
  "CONFIRMED",
  "REJECTED",
  "CANCELLED",
  "COMPLETED",
]);

export const negotiationActorEnum = pgEnum("negotiation_actor", ["RIDER", "DRIVER"]);

export const negotiationMessageStatusEnum = pgEnum("negotiation_message_status", [
  "PROPOSED",
  "ACCEPTED",
  "REJECTED",
  "WITHDRAWN",
]);
