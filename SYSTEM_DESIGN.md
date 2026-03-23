# CarRentRepair System Design

## Stack Decision

### Frontend
- Next.js
- TypeScript
- Shadcn UI
- Tailwind CSS

### Backend
- Express.js
- TypeScript
- Better Auth

### Database
- PostgreSQL
- Drizzle ORM

### Recommended Supporting Infrastructure
- Object storage for car and shop images: S3 or Cloudflare R2
- Email delivery: Resend, SendGrid, or Postmark
- Cache and queue later if needed: Redis

## Architecture Summary
CarRentRepair will use a split frontend and backend architecture:

- `client/`: Next.js app for the web interface
- `server/`: Express.js API for business logic, authentication routes, booking workflows, notifications, and admin actions
- `PostgreSQL`: primary source of truth for users, cars, shops, services, bookings, and status history

This keeps the UI layer clean while placing business rules, approval workflows, and database access in the Express backend.

## Why This Stack Fits

### Next.js
- good SEO for public pages such as car listings and repair shop discovery
- clean app router structure for user, owner, shop, and admin dashboards
- easy integration with Shadcn UI

### Express.js
- simple and flexible API layer
- easy to organize role-based business logic
- good fit for Better Auth server-side integration

### PostgreSQL + Drizzle
- relational data fits this product well
- strong support for bookings, approvals, status history, and auditability
- Drizzle gives type-safe schema and query management

### Better Auth
- good fit for session-based auth
- works with a database-backed user model
- easier to maintain than building auth manually

### Shadcn UI
- fast way to build admin panels, forms, tables, dialogs, and dashboards
- gives good control over design instead of locking you into a heavy component framework

## Core Domains

### 1. Identity and Access
- users
- roles
- sessions
- admin verification

### 2. Car Rental
- car listings
- car availability
- rental requests
- booking approval workflow

### 3. Repair Marketplace
- repair shops
- services
- working hours
- repair booking requests
- estimate-based pricing

### 4. Repair Tracking
- repair jobs
- status changes
- custom notes
- notification triggers

### 5. Notification System
- in-app notifications
- email notifications

## High-Level Architecture

```mermaid
flowchart LR
    U["Users / Car Owners / Repair Shops / Admin"] --> N["Next.js Frontend"]
    N --> E["Express.js API"]
    E --> A["Better Auth"]
    E --> D["PostgreSQL + Drizzle ORM"]
    E --> O["Object Storage"]
    E --> M["Email Provider"]

    A --> D
```

## Authentication Topology
Better Auth should be hosted in the Express backend, not split across both apps.

Recommended model:
- Next.js handles UI, protected routes, and session-aware rendering
- Express owns auth endpoints, session creation, cookie issuance, and user identity
- PostgreSQL stores users, sessions, and auth-related tables through Drizzle

Important implementation note:
- deploy frontend and backend under a compatible domain strategy, such as `app.example.com` and `api.example.com`
- configure Better Auth cookies, CORS, and trusted origins carefully
- avoid duplicating auth logic in both Next.js and Express

## Suggested Deployment Shape

```mermaid
flowchart TB
    subgraph Client
        FE["Next.js App"]
    end

    subgraph Server
        API["Express API"]
        AUTH["Better Auth Routes"]
        JOBS["Notification / Background Jobs"]
    end

    subgraph Data
        DB["PostgreSQL"]
        FILES["Image Storage"]
    end

    subgraph External
        EMAIL["Email Service"]
    end

    FE --> API
    FE --> AUTH
    API --> DB
    AUTH --> DB
    API --> FILES
    JOBS --> EMAIL
    JOBS --> DB
    API --> JOBS
```

## Main Request Flows

### Rental Booking Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend as Next.js
    participant API as Express API
    participant DB as PostgreSQL
    participant Email as Email Service

    User->>Frontend: Select car and date range
    Frontend->>API: Create rental booking request
    API->>DB: Check availability
    API->>DB: Save pending booking
    API->>Email: Notify owner of request
    API-->>Frontend: Return pending status
    Frontend-->>User: Show booking submitted
```

### Repair Booking and Tracking Flow

```mermaid
sequenceDiagram
    participant Owner as Car Owner
    participant Frontend as Next.js
    participant API as Express API
    participant DB as PostgreSQL
    participant Shop as Repair Shop
    participant Email as Email Service

    Owner->>Frontend: Submit repair request
    Frontend->>API: Create repair booking
    API->>DB: Save pending request
    API-->>Shop: New booking visible in dashboard
    Shop->>API: Approve request and set estimate
    API->>DB: Update repair booking
    API->>Email: Notify owner
    Shop->>API: Update stage and add note
    API->>DB: Save status history
    API->>Email: Notify owner about status change
```

## Recommended Module Boundaries

### Frontend Modules
- public marketing pages
- authentication pages
- user dashboard
- car owner dashboard
- repair shop dashboard
- admin dashboard

### Backend Modules
- `auth`
- `users`
- `cars`
- `car-availability`
- `rental-bookings`
- `repair-shops`
- `repair-services`
- `shop-schedules`
- `repair-bookings`
- `repair-status-history`
- `notifications`
- `admin`

## Suggested Project Structure

```text
CarRentRepair/
  client/
    app/
    components/
    lib/
    features/
  server/
    src/
      modules/
        auth/
        users/
        cars/
        rental-bookings/
        repair-shops/
        repair-services/
        repair-bookings/
        notifications/
        admin/
      db/
        schema/
        migrations/
      lib/
      middlewares/
      routes/
      jobs/
```

## Core Database Entities

### Identity
- users
- sessions
- accounts
- roles

### Rental
- cars
- car_images
- car_availability
- rental_bookings
- rental_booking_status_history

### Repair
- repair_shops
- repair_shop_images
- repair_services
- repair_shop_schedules
- repair_bookings
- repair_booking_notes
- repair_status_history

### Shared
- notifications
- email_logs
- admin_verifications

## Key Domain Rules

### Rental Rules
- bookings are request-based
- owners manually approve or reject
- approved bookings must not overlap for the same car

### Repair Rules
- repair shops define open dates and time slots
- repair requests are estimate-based
- shops can update predefined repair stages
- shops can also add custom notes during the process

### Access Rules
- one account can act as normal user and car owner
- repair shops require admin verification before public listing
- admin has moderation authority across the platform

## API Style Recommendation
Use REST for the first version. It is simpler for this product and easier to organize around resource-based flows.

Example route groups:
- `/api/auth/*`
- `/api/users/*`
- `/api/cars/*`
- `/api/rental-bookings/*`
- `/api/repair-shops/*`
- `/api/repair-services/*`
- `/api/repair-bookings/*`
- `/api/notifications/*`
- `/api/admin/*`

## Notification Design

### In-App
Store notifications in PostgreSQL and show them in the dashboard.

### Email
Trigger emails for:
- rental request submitted
- rental request approved or rejected
- repair request submitted
- repair request approved or rejected
- repair status updated

Later, these can move to a background queue if traffic increases.

## Security and Reliability Notes
- use Better Auth for session management
- validate all request payloads at the API layer
- enforce role-based authorization on every protected route
- use database transactions for approval and status update workflows
- store audit history for repair status changes and booking approvals
- rate limit auth and public form endpoints

## Recommended Build Order
1. Auth and role model
2. User and profile setup
3. Car listing and rental booking flow
4. Repair shop listing and repair booking flow
5. Repair status tracking and notifications
6. Admin verification and moderation

## Skills That Fit This Stack
- `shadcn-ui`: for component installation and correct usage patterns
- `vercel-react-best-practices`: for Next.js and React performance decisions
- `playwright`: for end-to-end testing of booking flows
- `frontend-design`: for refining the public website and dashboards
- `security-best-practices`: for a later security review of Express and TypeScript code

## Short Recommendation
This stack is a good fit. Keep Next.js focused on UI and route rendering, keep Express responsible for business logic and auth integration, and use PostgreSQL plus Drizzle as the single source of truth for approvals, schedules, bookings, and repair history.
