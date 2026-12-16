# Alexa Ride — Next.js marketplace starter
Responsive, SEO-oriented Next.js App Router frontend for an asset-light two-wheeler rental marketplace connecting travellers with independent local rental providers.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000. Set NEXT_PUBLIC_SITE_URL to the verified canonical domain before deployment.

## Routes
- / — landing page and demo destination/date search
- /destinations/manali
- /destinations/rishikesh
- /destinations/udaipur
- /destinations/pushkar
- /sitemap.xml and /robots.txt

## Architecture direction
Use a modular monolith with Next.js, PostgreSQL and Prisma. Domain modules: auth, partners, fleet, search, bookings, admin. See docs/ARCHITECTURE.md.

Core entities to implement: User, Role, Partner, PartnerDocument, Vehicle, AvailabilitySlot, PricingRule, Booking, BookingStatusHistory, BookingFeeLedger, PaymentAttempt, Refund, Payout, Review, SupportTicket, AuditLog and Notification.

The proposed ₹50 platform fee must be configurable and recorded in a booking ledger, not hardcoded into UI. Store money as integer paise with currency code. Prevent overlapping reservations transactionally and use idempotency keys.

## Security and launch gates
- Server-side authorization on every protected operation.
- Validate all untrusted input server-side and rate-limit sensitive endpoints.
- Use secure httpOnly sessions and private storage for identity/vehicle documents.
- Add audit trails for admin actions, booking changes, payments and refunds.
- Verify partners, vehicle registration/insurance and local regulatory requirements before listing.
- Publish privacy notice, terms, cancellation/refund policy and partner agreement before collecting real data.

## SEO
Destination pages target natural phrases such as bike rental in Manali, scooty on rent in Rishikesh, motorcycle rental in Udaipur, bike on rent in Pushkar and self-drive two-wheeler rental India. Publish genuinely useful destination guides. Do not fabricate inventory, reviews, prices or provider counts.

## Demo limitations
This is a frontend starter. Authentication, live inventory, partner/admin portals, database, booking confirmation, payments, notifications and operational verification are not connected. Search and partner forms are demo interactions. Sample content is not live inventory or pricing.

## Deployment
Import this GitHub repository into Vercel as a Next.js project. Build command: npm run build. Configure environment variables, verify routes and SEO, then attach a verified domain. The domain shown in .env.example is a placeholder and must be verified before use.
