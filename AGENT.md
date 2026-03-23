# CarRentRepair

## Product Summary
CarRentRepair is a full-stack automotive marketplace for Bangladesh with two core modules:

1. Car rental
2. Car repair service booking

The platform allows car owners to register and list their vehicles for rent, and allows customers to request bookings for specific dates. It also allows mechanic shops to register, publish repair services, receive service bookings, and update repair progress so car owners stay informed throughout the repair lifecycle.

## Product Vision
Create a single platform where users in Bangladesh can:

- rent a car for a specific date
- list their own car for rent
- discover verified mechanic shops
- book repair services
- track repair progress through stage-based updates and notes

## Market Scope
- Launch region: Bangladesh
- Coverage goal: nationwide
- Search should support location-based filtering such as division, district, city, or area

## Main User Types

### 1. User
A user can:
- browse and request rental cars
- browse and request repair services
- receive booking updates
- receive repair status notifications

### 2. Car Owner
A car owner can:
- create and manage car listings
- set rental availability
- review incoming rental requests
- approve or reject bookings
- book repair services for their own car
- track repair status and notes

Note: the same account can act as both a normal user and a car owner.

### 3. Repair Shop
A repair shop can:
- create a business profile
- define shop hours, available dates, and time slots
- publish repair services
- receive repair booking requests
- approve or reject repair bookings
- share estimated pricing
- update repair status in stages
- add custom notes during the repair process

### 4. Admin
An admin can:
- verify repair shops before they go live
- moderate listings and users
- manage disputes and flagged accounts
- monitor platform activity

## Core Modules

### Car Rental Module
Purpose: enable car owners to list cars and customers to request rentals.

Key capabilities:
- user authentication and profile setup
- car registration and listing creation
- car details such as brand, model, year, location, images, and daily price
- availability calendar or blocked dates
- rental requests for specific date ranges
- owner approval or rejection workflow
- booking status tracking
- in-app and email notifications

### Car Repair Module
Purpose: enable users to find mechanic shops, request services, and track repair progress.

Key capabilities:
- repair shop registration
- admin verification before listing is public
- shop profile with location, hours, contact details, and service list
- repair booking requests based on shop availability
- estimate-based pricing
- booking approval or rejection workflow
- progress tracking with predefined stages
- custom notes from the shop
- in-app and email notifications

## Core Booking Logic

### Rental Booking Flow
1. Car owner creates a listing and sets availability.
2. User browses cars and selects a date range.
3. User submits a rental request.
4. Car owner manually approves or rejects the request.
5. Both sides receive booking status updates.

Rental bookings are request-based, not instant.

### Repair Booking Flow
1. Repair shop publishes shop profile, services, and open dates or time slots.
2. User chooses a shop, service, and preferred booking time.
3. User submits a repair request.
4. Shop reviews the request and shares or confirms an estimate.
5. Shop approves or rejects the booking.
6. During service, the shop updates repair progress and notes.
7. Car owner receives in-app and email notifications for important updates.

Repair bookings are request-based and price estimates may vary depending on the vehicle condition and inspection outcome.

## Repair Status Workflow
Repair progress is a required part of the repair module.

Suggested default stages:
1. Booking Confirmed
2. Vehicle Received
3. Inspection Completed
4. Repair In Progress
5. Ready for Pickup
6. Completed

Optional exception states:
- Waiting for Parts
- Waiting for Customer Approval
- Cancelled

Each status update should include:
- timestamp
- actor who updated it
- optional custom note
- optional revised estimate if needed later in the workflow

## Notifications
The platform should support:
- in-app notifications
- email notifications

Important notification events:
- rental request submitted
- rental request approved
- rental request rejected
- repair booking submitted
- repair booking approved
- repair booking rejected
- repair status changed
- new repair note added

## Pricing Model

### Rental
- initial assumption: daily rental price
- owners control their own listed rental price

### Repair
- pricing is estimate-based
- final cost may depend on inspection and repair scope
- shops should be able to provide notes with estimates

## Verification and Trust
- Repair shops must be verified by admin before going live
- Car listings and users may also be moderated by admin
- Future versions can add ratings, reviews, and document verification

## MVP Scope
The first version should include:

- authentication and profile management
- unified account system with role-based permissions
- car listing creation and management
- date-based rental request flow
- manual approval or rejection for rental bookings
- repair shop profile creation
- admin verification for repair shops
- repair service listing
- shop availability setup with open dates and time slots
- repair booking request flow
- estimate-based repair booking management
- repair stage updates with custom notes
- in-app notifications
- email notifications
- admin moderation tools

## Out of Scope for Initial MVP
- online payments
- wallet or refund system
- real-time chat
- ratings and reviews
- advanced analytics
- dynamic pricing
- multi-branch repair shop management

## Planned Future Features
- integrated payment system
- ratings and reviews for cars and repair shops
- cancellation and refund workflows
- chat between users, owners, and shops
- advanced reporting and analytics
- shop estimate revision flow after inspection

## Functional Requirements

### Rental Requirements
- prevent overlapping approved bookings for the same car
- allow owners to manage unavailable dates
- allow users to view booking request status
- store booking history for both owner and renter

### Repair Requirements
- allow shops to define open days and time slots
- allow users to submit repair requests against available times
- allow shops to approve or reject requests
- allow shops to update repair stages over time
- allow shops to add custom notes to each update
- preserve repair status history with timestamps

### Admin Requirements
- review and verify repair shops
- suspend fraudulent or invalid listings
- manage reports and moderation actions

## Suggested Success Metrics
- number of active car listings
- number of verified repair shops
- number of rental requests submitted
- number of repair bookings submitted
- rental approval rate
- repair completion rate
- percentage of repair jobs with full status tracking
- repeat bookings by users

## Product Positioning
CarRentRepair is a Bangladesh-wide automotive marketplace where users can book rental cars and repair services from one account, while car owners and repair shops manage requests, schedules, estimates, and service progress in a structured way.
