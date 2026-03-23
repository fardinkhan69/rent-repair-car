# API Route Map

## Purpose
This document defines the initial REST API surface for the Express backend.

Base prefix:
- `/api`

Auth ownership:
- Better Auth should live in the backend and expose its auth endpoints from this server

## Route Groups

### Auth

| Method | Path | Access | Purpose |
|---|---|---|---|
| `GET/POST` | `/api/auth/*` | Public / Authenticated | Better Auth managed endpoints |
| `GET` | `/api/auth/session` | Authenticated | Return current session user |
| `POST` | `/api/auth/logout` | Authenticated | End current session |

## Users

| Method | Path | Access | Purpose |
|---|---|---|---|
| `GET` | `/api/users/me` | Authenticated | Get current user profile |
| `PATCH` | `/api/users/me` | Authenticated | Update current user profile |
| `GET` | `/api/users/me/roles` | Authenticated | Get current user roles |
| `POST` | `/api/users/me/roles` | Authenticated | Add a new role profile such as car owner |

## Cars

| Method | Path | Access | Purpose |
|---|---|---|---|
| `GET` | `/api/cars` | Public | List cars with filters |
| `GET` | `/api/cars/:carId` | Public | Get car details |
| `POST` | `/api/cars` | Car Owner | Create car listing |
| `PATCH` | `/api/cars/:carId` | Car Owner | Update own car listing |
| `DELETE` | `/api/cars/:carId` | Car Owner | Soft-delete or deactivate car listing |
| `POST` | `/api/cars/:carId/images` | Car Owner | Attach uploaded car images |

Suggested filters:
- `division`
- `district`
- `area`
- `startDate`
- `endDate`
- `minPrice`
- `maxPrice`
- `brand`
- `transmission`

## Car Availability

| Method | Path | Access | Purpose |
|---|---|---|---|
| `GET` | `/api/cars/:carId/availability` | Public | View availability calendar |
| `POST` | `/api/cars/:carId/availability` | Car Owner | Add blocked or available window |
| `PATCH` | `/api/cars/:carId/availability/:availabilityId` | Car Owner | Update availability row |
| `DELETE` | `/api/cars/:carId/availability/:availabilityId` | Car Owner | Remove availability row |

## Rental Bookings

| Method | Path | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/rental-bookings` | Authenticated | Create rental booking request |
| `GET` | `/api/rental-bookings/me` | Authenticated | List bookings made by current user |
| `GET` | `/api/rental-bookings/owner` | Car Owner | List bookings for owned cars |
| `GET` | `/api/rental-bookings/:bookingId` | Authenticated | Get booking details if participant |
| `PATCH` | `/api/rental-bookings/:bookingId/approve` | Car Owner | Approve pending booking |
| `PATCH` | `/api/rental-bookings/:bookingId/reject` | Car Owner | Reject pending booking |
| `PATCH` | `/api/rental-bookings/:bookingId/cancel` | Authenticated | Cancel booking by allowed actor |
| `GET` | `/api/rental-bookings/:bookingId/history` | Authenticated | Get booking status history |

## Ride Offers

| Method | Path | Access | Purpose |
|---|---|---|---|
| `GET` | `/api/ride-offers` | Public | List driver ride offers with date and route filters |
| `GET` | `/api/ride-offers/:rideOfferId` | Public | Get ride offer details |
| `POST` | `/api/ride-offers` | Driver | Create a ride offer for a specific day |
| `PATCH` | `/api/ride-offers/:rideOfferId` | Driver | Update own ride offer |
| `PATCH` | `/api/ride-offers/:rideOfferId/status` | Driver | Mark offer as full, cancelled, or completed |

Suggested filters:
- `date`
- `originDistrict`
- `destinationDistrict`
- `minPrice`
- `maxPrice`
- `availableSeats`

## Ride Bookings

| Method | Path | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/ride-bookings` | Authenticated | Create a ride booking request |
| `GET` | `/api/ride-bookings/me` | Authenticated | List ride bookings made by current user |
| `GET` | `/api/ride-bookings/driver` | Driver | List bookings for the driver's ride offers |
| `GET` | `/api/ride-bookings/:bookingId` | Authenticated | Get booking details if participant |
| `POST` | `/api/ride-bookings/:bookingId/negotiations` | Authenticated | Add a new rider or driver price proposal |
| `GET` | `/api/ride-bookings/:bookingId/negotiations` | Authenticated | View negotiation history |
| `PATCH` | `/api/ride-bookings/:bookingId/confirm` | Driver | Confirm booking after agreement |
| `PATCH` | `/api/ride-bookings/:bookingId/reject` | Driver | Reject booking request |
| `PATCH` | `/api/ride-bookings/:bookingId/cancel` | Authenticated | Cancel booking by allowed participant |
| `GET` | `/api/ride-bookings/:bookingId/history` | Authenticated | Get booking lifecycle history |

## Repair Shops

| Method | Path | Access | Purpose |
|---|---|---|---|
| `GET` | `/api/repair-shops` | Public | List verified repair shops |
| `GET` | `/api/repair-shops/:shopId` | Public | Get repair shop details |
| `POST` | `/api/repair-shops` | Authenticated | Register a repair shop |
| `PATCH` | `/api/repair-shops/:shopId` | Repair Shop Owner | Update own shop |
| `DELETE` | `/api/repair-shops/:shopId` | Repair Shop Owner | Deactivate own shop |
| `POST` | `/api/repair-shops/:shopId/images` | Repair Shop Owner | Attach shop images |

Suggested filters:
- `division`
- `district`
- `area`
- `service`
- `verificationStatus`

Public list should only show:
- verified
- active

## Repair Services

| Method | Path | Access | Purpose |
|---|---|---|---|
| `GET` | `/api/repair-shops/:shopId/services` | Public | List services for a shop |
| `POST` | `/api/repair-shops/:shopId/services` | Repair Shop Owner | Create service |
| `PATCH` | `/api/repair-shops/:shopId/services/:serviceId` | Repair Shop Owner | Update service |
| `DELETE` | `/api/repair-shops/:shopId/services/:serviceId` | Repair Shop Owner | Remove or deactivate service |

## Repair Schedules

| Method | Path | Access | Purpose |
|---|---|---|---|
| `GET` | `/api/repair-shops/:shopId/schedules` | Public | Get shop schedule |
| `POST` | `/api/repair-shops/:shopId/schedules` | Repair Shop Owner | Add schedule rule or override |
| `PATCH` | `/api/repair-shops/:shopId/schedules/:scheduleId` | Repair Shop Owner | Update schedule |
| `DELETE` | `/api/repair-shops/:shopId/schedules/:scheduleId` | Repair Shop Owner | Remove schedule rule |

## Repair Bookings

| Method | Path | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/repair-bookings` | Authenticated | Create repair booking request |
| `GET` | `/api/repair-bookings/me` | Authenticated | List repair bookings made by current user |
| `GET` | `/api/repair-bookings/shop` | Repair Shop Owner | List bookings for owned shops |
| `GET` | `/api/repair-bookings/:bookingId` | Authenticated | Get repair booking details if participant |
| `PATCH` | `/api/repair-bookings/:bookingId/approve` | Repair Shop Owner | Approve booking and set estimate |
| `PATCH` | `/api/repair-bookings/:bookingId/reject` | Repair Shop Owner | Reject booking |
| `PATCH` | `/api/repair-bookings/:bookingId/cancel` | Authenticated | Cancel booking by allowed actor |

## Repair Status and Notes

| Method | Path | Access | Purpose |
|---|---|---|---|
| `GET` | `/api/repair-bookings/:bookingId/status-history` | Authenticated | View repair timeline |
| `POST` | `/api/repair-bookings/:bookingId/status-history` | Repair Shop Owner | Add repair stage update |
| `GET` | `/api/repair-bookings/:bookingId/notes` | Authenticated | View repair notes |
| `POST` | `/api/repair-bookings/:bookingId/notes` | Repair Shop Owner | Add custom note |

Payload for stage updates should support:
- `stage`
- `customNote`
- `estimateRevision`

## Notifications

| Method | Path | Access | Purpose |
|---|---|---|---|
| `GET` | `/api/notifications` | Authenticated | List current user notifications |
| `PATCH` | `/api/notifications/:notificationId/read` | Authenticated | Mark one notification as read |
| `PATCH` | `/api/notifications/read-all` | Authenticated | Mark all notifications as read |

## Uploads

| Method | Path | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/uploads/presign` | Authenticated | Create signed upload request |

## Admin

| Method | Path | Access | Purpose |
|---|---|---|---|
| `GET` | `/api/admin/repair-shops/pending` | Admin | List shops awaiting verification |
| `PATCH` | `/api/admin/repair-shops/:shopId/verify` | Admin | Verify repair shop |
| `PATCH` | `/api/admin/repair-shops/:shopId/reject` | Admin | Reject repair shop |
| `GET` | `/api/admin/cars` | Admin | Review car listings |
| `PATCH` | `/api/admin/cars/:carId/suspend` | Admin | Suspend car listing |
| `PATCH` | `/api/admin/users/:userId/suspend` | Admin | Suspend user |
| `GET` | `/api/admin/bookings/rentals` | Admin | Review rental bookings |
| `GET` | `/api/admin/bookings/repairs` | Admin | Review repair bookings |

## Access Control Rules

### Public
- browse cars
- browse repair shops
- view listing details
- view public schedules and availability

### Authenticated User
- create rental booking request
- create ride booking request
- create repair booking request
- view own notifications
- manage own basic profile

### Driver
- create and manage ride offers
- negotiate ride booking prices
- confirm or reject ride bookings for owned offers

### Car Owner
- create and manage cars
- manage car availability
- approve and reject rental bookings for owned cars

### Repair Shop Owner
- create and manage repair shop profile
- create services and schedules
- approve and reject repair requests
- update repair status and notes

### Admin
- verify repair shops
- moderate users and listings
- review platform activity

## Response Pattern Recommendation
Use a consistent response envelope:

```json
{
  "success": true,
  "message": "Optional human-readable message",
  "data": {}
}
```

Error response:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": []
}
```

## Versioning Recommendation
Start with unversioned internal routing if speed matters, but prefer:
- `/api/v1/...`

If you adopt versioning now, use it consistently from day one.
