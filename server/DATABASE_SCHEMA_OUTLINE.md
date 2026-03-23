# Database Schema Outline

## Purpose
This document outlines the PostgreSQL schema for the backend. It is designed for Drizzle ORM and normalized around the two core domains:

- car rental
- ride sharing
- car repair services

## Core Design Principles
- use UUID primary keys
- keep audit history for status changes
- separate listings from bookings
- store role and verification state explicitly
- use timestamps on all business tables

## 1. Auth and Identity

### `users`
Primary user record.

Suggested columns:
- `id` UUID PK
- `name` varchar
- `email` varchar unique
- `phone` varchar unique nullable
- `image_url` varchar nullable
- `is_active` boolean default true
- `created_at` timestamp
- `updated_at` timestamp

### `user_roles`
Supports multi-role access for one account.

Suggested columns:
- `id` UUID PK
- `user_id` UUID FK -> users.id
- `role` enum
- `created_at` timestamp

Unique index:
- `(user_id, role)`

### Better Auth tables
Exact names depend on Better Auth configuration, but expect equivalents for:
- `session`
- `account`
- `verification`

## 2. Car Rental

### `cars`
Main car listing table.

Suggested columns:
- `id` UUID PK
- `owner_user_id` UUID FK -> users.id
- `title` varchar
- `slug` varchar unique
- `brand` varchar
- `model` varchar
- `year` integer
- `registration_number` varchar nullable
- `transmission` varchar
- `fuel_type` varchar
- `seat_count` integer
- `location_division` varchar
- `location_district` varchar
- `location_area` varchar
- `daily_rate` numeric(10,2)
- `description` text
- `is_active` boolean default true
- `created_at` timestamp
- `updated_at` timestamp

Indexes:
- `(owner_user_id)`
- `(location_district)`
- `(is_active)`

### `car_images`
- `id` UUID PK
- `car_id` UUID FK -> cars.id
- `file_url` varchar
- `sort_order` integer
- `created_at` timestamp

### `car_availability`
Stores owner-defined availability or blocked windows.

Suggested columns:
- `id` UUID PK
- `car_id` UUID FK -> cars.id
- `start_date` date
- `end_date` date
- `status` enum (`AVAILABLE`, `BLOCKED`)
- `note` varchar nullable
- `created_at` timestamp

Indexes:
- `(car_id, start_date, end_date)`

### `rental_bookings`
Request-based booking record.

Suggested columns:
- `id` UUID PK
- `car_id` UUID FK -> cars.id
- `renter_user_id` UUID FK -> users.id
- `owner_user_id` UUID FK -> users.id
- `start_date` date
- `end_date` date
- `total_days` integer
- `daily_rate_snapshot` numeric(10,2)
- `total_amount_estimate` numeric(10,2)
- `status` enum
- `pickup_note` text nullable
- `rejection_reason` text nullable
- `approved_at` timestamp nullable
- `created_at` timestamp
- `updated_at` timestamp

Indexes:
- `(car_id, start_date, end_date)`
- `(renter_user_id)`
- `(owner_user_id)`
- `(status)`

### `rental_booking_status_history`
Append-only status tracking.

Suggested columns:
- `id` UUID PK
- `rental_booking_id` UUID FK -> rental_bookings.id
- `status` enum
- `note` text nullable
- `changed_by_user_id` UUID FK -> users.id
- `created_at` timestamp

## 3. Ride Sharing

### `ride_offers`
Driver-published ride availability for a specific day.

Suggested columns:
- `id` UUID PK
- `driver_user_id` UUID FK -> users.id
- `car_id` UUID FK -> cars.id nullable
- `title` varchar
- `ride_date` date
- `departure_time` time
- `origin_division` varchar
- `origin_district` varchar
- `origin_area` varchar
- `origin_address` text
- `destination_division` varchar
- `destination_district` varchar
- `destination_area` varchar
- `destination_address` text
- `available_seats` integer
- `base_price_per_seat` numeric(10,2)
- `negotiation_allowed` boolean
- `note` text nullable
- `status` enum (`OPEN`, `FULL`, `CANCELLED`, `COMPLETED`)
- `created_at` timestamp
- `updated_at` timestamp

Indexes:
- `(driver_user_id)`
- `(ride_date)`
- `(status)`

### `ride_bookings`
Booking request created by a rider against a ride offer.

Suggested columns:
- `id` UUID PK
- `ride_offer_id` UUID FK -> ride_offers.id
- `rider_user_id` UUID FK -> users.id
- `driver_user_id` UUID FK -> users.id
- `requested_ride_date` date
- `seat_count` integer
- `pickup_division` varchar
- `pickup_district` varchar
- `pickup_area` varchar
- `pickup_address` text
- `dropoff_division` varchar
- `dropoff_district` varchar
- `dropoff_area` varchar
- `dropoff_address` text
- `listed_price_per_seat_snapshot` numeric(10,2)
- `rider_initial_offer_total` numeric(10,2) nullable
- `latest_driver_offer_total` numeric(10,2) nullable
- `agreed_total_price` numeric(10,2) nullable
- `status` enum (`PENDING`, `NEGOTIATING`, `CONFIRMED`, `REJECTED`, `CANCELLED`, `COMPLETED`)
- `rider_note` text nullable
- `rejection_reason` text nullable
- `cancellation_reason` text nullable
- `confirmed_at` timestamp nullable
- `completed_at` timestamp nullable
- `created_at` timestamp
- `updated_at` timestamp

Indexes:
- `(ride_offer_id)`
- `(rider_user_id)`
- `(driver_user_id)`
- `(status)`

### `ride_booking_negotiations`
Append-only price negotiation thread for a booking.

Suggested columns:
- `id` UUID PK
- `ride_booking_id` UUID FK -> ride_bookings.id
- `proposed_by_user_id` UUID FK -> users.id
- `actor` enum (`RIDER`, `DRIVER`)
- `proposed_total_price` numeric(10,2)
- `message` text nullable
- `status` enum (`PROPOSED`, `ACCEPTED`, `REJECTED`, `WITHDRAWN`)
- `created_at` timestamp

Indexes:
- `(ride_booking_id, created_at)`

### `ride_booking_status_history`
Append-only booking lifecycle history for ride requests.

Suggested columns:
- `id` UUID PK
- `ride_booking_id` UUID FK -> ride_bookings.id
- `status` enum
- `note` text nullable
- `changed_by_user_id` UUID FK -> users.id
- `created_at` timestamp

## 4. Repair Shops and Services

### `repair_shops`
Main shop profile.

Suggested columns:
- `id` UUID PK
- `owner_user_id` UUID FK -> users.id
- `name` varchar
- `slug` varchar unique
- `email` varchar nullable
- `phone` varchar
- `description` text
- `division` varchar
- `district` varchar
- `area` varchar
- `address_line` varchar
- `verification_status` enum
- `verification_note` text nullable
- `is_active` boolean default false
- `created_at` timestamp
- `updated_at` timestamp

Indexes:
- `(owner_user_id)`
- `(verification_status)`
- `(district)`

### `repair_shop_images`
- `id` UUID PK
- `repair_shop_id` UUID FK -> repair_shops.id
- `file_url` varchar
- `sort_order` integer
- `created_at` timestamp

### `repair_services`
Service catalog per shop.

Suggested columns:
- `id` UUID PK
- `repair_shop_id` UUID FK -> repair_shops.id
- `name` varchar
- `slug` varchar
- `description` text nullable
- `base_price_estimate` numeric(10,2) nullable
- `estimated_duration_hours` integer nullable
- `is_active` boolean default true
- `created_at` timestamp
- `updated_at` timestamp

Indexes:
- `(repair_shop_id)`
- `(repair_shop_id, is_active)`

### `repair_shop_schedules`
Defines recurring schedule and available time windows.

Suggested columns:
- `id` UUID PK
- `repair_shop_id` UUID FK -> repair_shops.id
- `day_of_week` smallint nullable
- `specific_date` date nullable
- `open_time` time
- `close_time` time
- `is_closed` boolean default false
- `created_at` timestamp
- `updated_at` timestamp

Rule:
- use either `day_of_week` for repeating weekly schedule or `specific_date` for custom override

Indexes:
- `(repair_shop_id, day_of_week)`
- `(repair_shop_id, specific_date)`

## 5. Repair Booking and Tracking

### `repair_bookings`
Main repair request table.

Suggested columns:
- `id` UUID PK
- `repair_shop_id` UUID FK -> repair_shops.id
- `service_id` UUID FK -> repair_services.id nullable
- `customer_user_id` UUID FK -> users.id
- `vehicle_name` varchar
- `vehicle_registration_number` varchar nullable
- `requested_date` date
- `requested_time` time
- `customer_problem_note` text nullable
- `estimated_price` numeric(10,2) nullable
- `status` enum
- `approved_at` timestamp nullable
- `rejected_at` timestamp nullable
- `completed_at` timestamp nullable
- `created_at` timestamp
- `updated_at` timestamp

Indexes:
- `(repair_shop_id, requested_date, requested_time)`
- `(customer_user_id)`
- `(status)`

### `repair_status_history`
Tracks repair stage progression.

Suggested columns:
- `id` UUID PK
- `repair_booking_id` UUID FK -> repair_bookings.id
- `stage` enum
- `custom_note` text nullable
- `estimate_revision` numeric(10,2) nullable
- `changed_by_user_id` UUID FK -> users.id
- `created_at` timestamp

Indexes:
- `(repair_booking_id, created_at)`

### `repair_booking_notes`
Optional general notes not tied to a stage change.

Suggested columns:
- `id` UUID PK
- `repair_booking_id` UUID FK -> repair_bookings.id
- `note` text
- `created_by_user_id` UUID FK -> users.id
- `created_at` timestamp

## 5. Notifications and Admin

### `notifications`
In-app notification record.

Suggested columns:
- `id` UUID PK
- `user_id` UUID FK -> users.id
- `type` varchar
- `title` varchar
- `message` text
- `entity_type` varchar nullable
- `entity_id` UUID nullable
- `is_read` boolean default false
- `created_at` timestamp

Indexes:
- `(user_id, is_read, created_at)`

### `email_logs`
Tracks outbound email attempts.

Suggested columns:
- `id` UUID PK
- `user_id` UUID FK -> users.id nullable
- `email` varchar
- `template_key` varchar
- `status` varchar
- `provider_message_id` varchar nullable
- `created_at` timestamp

### `admin_verifications`
Tracks verification decisions for shops and later other entities.

Suggested columns:
- `id` UUID PK
- `entity_type` varchar
- `entity_id` UUID
- `status` enum
- `note` text nullable
- `reviewed_by_user_id` UUID FK -> users.id
- `created_at` timestamp

Indexes:
- `(entity_type, entity_id)`

## Relationship Summary

### Users
- one user can have many roles
- one user can own many cars
- one user can own one or more repair shops
- one user can create many rental bookings
- one user can create many repair bookings

### Cars
- one car has many images
- one car has many availability rows
- one car has many booking requests

### Repair Shops
- one repair shop has many images
- one repair shop has many services
- one repair shop has many schedules
- one repair shop has many repair bookings

### Bookings
- one rental booking has many status history rows
- one repair booking has many status history rows
- one repair booking can have many notes

## Recommended Enums
- `user_role`
- `verification_status`
- `rental_booking_status`
- `repair_booking_status`
- `repair_stage`
- `availability_status`

## Important Constraints
- no overlapping approved rental bookings for the same car
- no duplicate user-role rows
- repair shops must be verified before public listing
- repair status history should be append-only
- schedule entries should avoid conflicting overrides

## Drizzle Implementation Advice
- split schema files by domain
- keep enum definitions centralized
- use transactions for booking approvals
- add composite indexes for search and booking checks
