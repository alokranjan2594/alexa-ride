# Alexa Ride
An asset-light two-wheeler rental marketplace connecting travellers with independent local rental providers.

| Folder | What it is |
| --- | --- |
| `apps/web` | Next.js website |
| `apps/api` | NestJS API with PostgreSQL and Prisma |

## Run locally
Requires Node.js 22.12 or later and Docker.

```bash
npm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
npm run db:up
npm run db:migrate
npm run db:seed
npm run dev
```
The website is at http://localhost:3000 and the API at http://localhost:4000/api. The website forwards `/api` to the API, so http://localhost:3000/api/health should return `{"status":"ok"}`.

Without Docker, create the `alexa_ride` and `alexa_ride_test` databases yourself and set both URLs in `apps/api/.env`. The migration enables the `btree_gist` extension, so the database user must be allowed to do that.

To create an admin, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `apps/api/.env` and run `npm run db:seed` again.

## Scripts
Run these from the top folder.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the website and API with live reload |
| `npm run build` | Build both for production |
| `npm run lint` / `npm run typecheck` | Check both apps |
| `npm test` | Test the API against `TEST_DATABASE_URL`, which it wipes. Run `npm run db:migrate:test` first |
| `npm run db:up` / `npm run db:down` | Start or stop PostgreSQL in Docker |
| `npm run db:migrate` | Apply database migrations |
| `npm run db:seed` | Add the destinations, and the admin if set |
| `npm run db:migrate:dev -w api` | Create a migration after editing `schema.prisma` |

## Website
Pages: `/`, `/destinations`, `/destinations/[city]`, `/how-it-works`, `/partners` and `/faqs`.

| Folder in `apps/web/src` | What goes there |
| --- | --- |
| `app` | One folder per page. Pages only arrange sections and set metadata |
| `features` | Parts with one job each: search, destinations, bikes, booking, partners, home and scenery |
| `components/ui` | Small reusable pieces, such as buttons, fields and the accordion |
| `components/layout` | Header, footer, logo and page headers |
| `data` | Cities, bikes, steps and FAQs |
| `config` | Site name, navigation and the platform fee |
| `lib` | Helpers for dates, SEO and class names |
| `styles` | Design tokens and global styles |

Each component keeps its styles beside it in a CSS module. To add a city, add it to `data/destinations.ts` and draw its scene in `features/scenery/landscapes.tsx`.

## API
All paths start with `/api`. Login uses an httpOnly session cookie. Money is in paise; dates look like `2026-12-19` and both days count.

| Method and path | Who | What it does |
| --- | --- | --- |
| GET `/health` | Anyone | Check the API and database |
| POST `/auth/register`, `/auth/login`, `/auth/logout` | Anyone | Accounts |
| GET `/auth/me` | Logged in | Current user |
| GET `/destinations` | Anyone | List destinations |
| GET `/vehicles?destination=&pickup=&return=&category=` | Anyone | Available vehicles |
| POST `/partner-enquiries` | Anyone | Register interest with an email |
| POST `/partners`, GET `/partners/me` | Logged in | Apply as a partner, see status |
| GET, POST `/partners/me/vehicles`; PATCH `/partners/me/vehicles/:id` | Verified partner | Manage vehicles |
| GET `/partners/me/bookings` | Partner | Bookings for their vehicles |
| POST `/bookings` with an `Idempotency-Key` header | Logged in | Request a booking |
| GET `/bookings` | Logged in | Own bookings |
| POST `/bookings/:id/confirm` | Verified partner | Accept a request |
| POST `/bookings/:id/decline` | Partner | Refuse a request |
| POST `/bookings/:id/cancel` | Traveller or partner | Cancel |
| GET `/admin/partner-enquiries`, `/admin/partners` | Admin | Review enquiries and applications |
| PATCH `/admin/partners/:id` | Admin | Verify, reject or suspend a partner |

Categories: `SCOOTER`, `COMMUTER`, `CRUISER`, `ADVENTURE`. See docs/ARCHITECTURE.md for the design.

## Security and launch gates
- Server-side authorization on every protected operation.
- Validate all untrusted input server-side and rate-limit sensitive endpoints.
- Use secure httpOnly sessions and private storage for identity/vehicle documents.
- Add audit trails for admin actions, booking changes, payments and refunds.
- Verify partners, vehicle registration/insurance and local regulatory requirements before listing.
- Publish privacy notice, terms, cancellation/refund policy and partner agreement before collecting real data.

## SEO
Destination pages target natural phrases such as bike rental in Manali, scooty on rent in Rishikesh, motorcycle rental in Udaipur, bike on rent in Pushkar and self-drive two-wheeler rental India. Publish genuinely useful destination guides. Do not fabricate inventory, reviews, prices or provider counts.

## Not built yet
- The website still uses its demo search and partner form. The API is ready for them, but they are not connected.
- Payments, refunds and payouts. The ₹50 platform fee is recorded in a ledger, not collected.
- Partner documents, reviews, support tickets and notifications.
- Email verification and password reset.
- Expiry of unanswered requests. A pending request holds its dates until someone declines or cancels it.

## Deployment
**Website (Vercel):** `vercel.json` builds `apps/web`, so leave the project's Root Directory empty. Set `NEXT_PUBLIC_SITE_URL` and `API_URL` in Vercel. Both are read at build time.

**API (any Node host):** from the top folder run `npm ci`, `npm run build -w api`, `npm run db:migrate`, then `npm start -w api`. Set `DATABASE_URL`, `NODE_ENV=production`, `PLATFORM_FEE_PAISE` and `TRUST_PROXY`. `TRUST_PROXY` must match the proxies in front of the API, or all visitors share one rate limit.

The domain in `apps/web/.env.example` is a placeholder and must be verified before use.
