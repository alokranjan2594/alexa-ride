# Alexa Ride architecture
Start with a modular monolith: Next.js App Router, PostgreSQL and Prisma. Keep domain boundaries clear and extract services only when scale and team ownership justify it.
## Domains
- auth: identity, sessions, roles and permissions
- partners: provider profiles, documents and verification workflow
- fleet: vehicles, rates, availability and blackout dates
- search: destination discovery and filtering
- bookings: reservation state machine, cancellation and platform-fee ledger
- admin: moderation, support, disputes and reporting
## Booking consistency
Reserve availability transactionally. Enforce no-overlap at database level. Payment and booking mutations must be idempotent.
## Security
Server-side authorization on every protected operation, server-side validation, rate limits, private document storage, signed URLs and audit trails. Do not collect real customer or payment data until privacy, terms, partner agreement and operational verification are ready.
