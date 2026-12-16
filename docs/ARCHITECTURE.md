# Alexa Ride architecture
A monorepo with two apps: `apps/web` (Next.js App Router) and `apps/api` (a NestJS modular monolith with PostgreSQL and Prisma). The browser only talks to the website, which forwards `/api` to the API. Keep domain boundaries clear and extract services only when scale and team ownership justify it.
## Domains
- auth: identity, sessions, roles and permissions
- partners: provider profiles, documents and verification workflow
- fleet: vehicles, rates, availability and blackout dates
- search: destination discovery and filtering
- bookings: reservation state machine, cancellation and platform-fee ledger
- admin: moderation, support, disputes and reporting
## Booking consistency
Reserve availability transactionally. Enforce no-overlap at database level. Payment and booking mutations must be idempotent.

How the API does this:
- `Booking_no_overlap`, a PostgreSQL exclusion constraint, stops two pending or confirmed bookings of one vehicle from sharing a day. It is hand-written SQL in the first migration because Prisma cannot express it. Check that new migrations don't drop it.
- Each booking request carries an `Idempotency-Key`, unique per traveller.
- Status changes only succeed from an allowed earlier status, and write history and fee ledger entries in the same transaction.
- Prices and the platform fee are copied onto the booking.
## Security
Server-side authorization on every protected operation, server-side validation, rate limits, private document storage, signed URLs and audit trails. Do not collect real customer or payment data until privacy, terms, partner agreement and operational verification are ready.
