# Backend Module Structure

## Purpose
This document defines the recommended module structure for the `server/` application.

Tech assumptions:
- Express.js
- TypeScript
- Better Auth
- PostgreSQL
- Drizzle ORM
- MVC-style route/controller/service separation per domain

## Recommended Folder Layout

```text
server/
  src/
    app.ts
    server.ts
    config/
      env.ts
      cors.ts
      auth.ts
    db/
      index.ts
      schema/
        auth.schema.ts
        users.schema.ts
        cars.schema.ts
        rentals.schema.ts
        rides.schema.ts
        repair-shops.schema.ts
        repairs.schema.ts
        notifications.schema.ts
      migrations/
      seeds/
    lib/
      logger.ts
      errors.ts
      response.ts
      pagination.ts
    middlewares/
      auth.middleware.ts
      role.middleware.ts
      error.middleware.ts
      validate.middleware.ts
    modules/
      auth/
        auth.controller.ts
        auth.service.ts
        auth.route.ts
      users/
        user.controller.ts
        user.service.ts
        user.route.ts
        user.validation.ts
      cars/
        car.controller.ts
        car.service.ts
        car.route.ts
        car.validation.ts
      car-availability/
        car-availability.controller.ts
        car-availability.service.ts
        car-availability.route.ts
        car-availability.validation.ts
      rental-bookings/
        rental-booking.controller.ts
        rental-booking.service.ts
        rental-booking.route.ts
        rental-booking.validation.ts
      ride-offers/
        ride-offer.controller.ts
        ride-offer.service.ts
        ride-offer.route.ts
        ride-offer.validation.ts
      ride-bookings/
        ride-booking.controller.ts
        ride-booking.service.ts
        ride-booking.route.ts
        ride-booking.validation.ts
      repair-shops/
        repair-shop.controller.ts
        repair-shop.service.ts
        repair-shop.route.ts
        repair-shop.validation.ts
      repair-services/
        repair-service.controller.ts
        repair-service.service.ts
        repair-service.route.ts
        repair-service.validation.ts
      repair-schedules/
        repair-schedule.controller.ts
        repair-schedule.service.ts
        repair-schedule.route.ts
        repair-schedule.validation.ts
      repair-bookings/
        repair-booking.controller.ts
        repair-booking.service.ts
        repair-booking.route.ts
        repair-booking.validation.ts
      repair-status/
        repair-status.controller.ts
        repair-status.service.ts
        repair-status.route.ts
        repair-status.validation.ts
      notifications/
        notification.controller.ts
        notification.service.ts
        notification.route.ts
      admin/
        admin.controller.ts
        admin.service.ts
        admin.route.ts
      uploads/
        upload.controller.ts
        upload.service.ts
        upload.route.ts
    jobs/
      email.job.ts
      notification.job.ts
    routes/
      index.ts
```

## Module Design Rules
- Each business domain lives in its own module under `src/modules`.
- Each module owns its controller, service, route, and validation layer.
- Shared database schema stays under `src/db/schema`.
- Cross-cutting behavior such as auth, role checks, validation, and error handling stays in `middlewares`.
- Background work such as email delivery can move into `jobs` without changing route contracts.

## Module Responsibilities

### `auth`
- integrate Better Auth
- issue sessions
- expose auth-related endpoints
- bridge authenticated session data into request context

### `users`
- profile data
- account details
- role-aware profile reads and updates

### `cars`
- create and update car listings
- manage car metadata, pricing, images, location, and listing status

### `car-availability`
- manage blocked dates and available rental windows
- support overlap checks before approval

### `rental-bookings`
- create rental requests
- owner approval or rejection
- booking lifecycle state management

### `ride-offers`
- publish driver ride availability for a specific day
- track origin, destination, departure time, seats, and base price
- allow a clean list/detail surface for frontend dashboards

### `ride-bookings`
- create rider booking requests for a ride offer
- support two-way price negotiation between rider and driver
- keep append-only negotiation and status history

### `repair-shops`
- create and update repair shop profiles
- track verification state
- manage shop-level metadata

### `repair-services`
- manage service catalog for each shop
- estimated pricing and service duration

### `repair-schedules`
- define opening days
- define available dates and time slots
- expose booking availability to users

### `repair-bookings`
- create repair requests
- accept or reject repair bookings
- store estimate values and appointment details

### `repair-status`
- update repair stages
- attach notes to status changes
- maintain full repair history

### `notifications`
- create in-app notifications
- mark notifications as read
- trigger email events

### `admin`
- verify repair shops
- review flagged listings
- suspend users, shops, or cars

### `uploads`
- generate upload URLs or handle media upload metadata
- attach image assets to cars or shops

## Controller / Service Pattern

### Controller
- parse request
- call validation and service
- return shaped API response

### Service
- implement business rules
- use Drizzle queries and transactions
- enforce authorization-sensitive behavior

### Validation
- validate payloads and params
- normalize dates, enums, and pagination inputs

## Suggested Shared Types
- `UserRole`: `USER`, `DRIVER`, `CAR_OWNER`, `REPAIR_SHOP`, `ADMIN`
- `RentalBookingStatus`: `PENDING`, `APPROVED`, `REJECTED`, `CANCELLED`, `COMPLETED`
- `RideOfferStatus`: `OPEN`, `FULL`, `CANCELLED`, `COMPLETED`
- `RideBookingStatus`: `PENDING`, `NEGOTIATING`, `CONFIRMED`, `REJECTED`, `CANCELLED`, `COMPLETED`
- `RepairBookingStatus`: `PENDING`, `APPROVED`, `REJECTED`, `CANCELLED`, `IN_PROGRESS`, `READY_FOR_PICKUP`, `COMPLETED`
- `RepairStage`: `BOOKING_CONFIRMED`, `VEHICLE_RECEIVED`, `INSPECTION_COMPLETED`, `REPAIR_IN_PROGRESS`, `READY_FOR_PICKUP`, `COMPLETED`
- `VerificationStatus`: `PENDING`, `VERIFIED`, `REJECTED`, `SUSPENDED`

## Recommended Build Order
1. `config`, `db`, `lib`, `middlewares`
2. `auth`
3. `users`
4. `cars`, `car-availability`
5. `ride-offers`, `ride-bookings`
6. `rental-bookings`
7. `repair-shops`, `repair-services`, `repair-schedules`
8. `repair-bookings`, `repair-status`
9. `notifications`
10. `admin`
11. `uploads`

## Notes
- Keep Better Auth as the single auth owner in the backend.
- Use Drizzle transactions in approval flows and status updates.
- Keep status history append-only for bookings and repairs.
