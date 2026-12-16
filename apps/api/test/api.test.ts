import assert from 'node:assert/strict';
import { type ChildProcess, spawn } from 'node:child_process';
import { after, before, test } from 'node:test';
import { PrismaPg } from '@prisma/adapter-pg';
import { hashPassword } from '../src/auth/password.js';
import { todayInIndia, toDate, toDay } from '../src/common/dates.js';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { testDatabaseUrl } from './database.js';

// Runs the built server against a real PostgreSQL database.
const url = testDatabaseUrl();
const PORT = 4099;
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });
const inDays = (n: number) =>
  toDay(new Date(toDate(todayInIndia()).getTime() + n * 86_400_000));

let server: ChildProcess;
let nextIp = 1;

/** One browser: it keeps its cookie and has its own IP address for rate limits. */
class Client {
  cookie = '';
  setCookie = '';
  private readonly ip = `10.0.0.${nextIp++}`;

  async call(method: string, path: string, body?: unknown, headers: Record<string, string> = {}) {
    const response = await fetch(`http://127.0.0.1:${PORT}/api${path}`, {
      method,
      headers: {
        'content-type': 'application/json',
        'x-forwarded-for': this.ip,
        cookie: this.cookie,
        ...headers,
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const set = response.headers.get('set-cookie');
    if (set) {
      this.setCookie = set;
      this.cookie = set.split(';')[0];
    }
    const text = await response.text();
    return { status: response.status, body: text ? JSON.parse(text) : undefined };
  }

  async register(name: string) {
    const email = `${name}@example.com`;
    const result = await this.call('POST', '/auth/register', { email, name, password: 'correct horse' });
    assert.equal(result.status, 201);
    return this;
  }

  book(vehicleId: string, from: number, to: number, key: string = crypto.randomUUID()) {
    return this.call(
      'POST',
      '/bookings',
      { vehicleId, pickup: inDays(from), return: inDays(to) },
      { 'idempotency-key': key },
    );
  }
}

const guest = new Client();
const asha = new Client();
const ravi = new Client();
const partner = new Client();
const admin = new Client();
let vehicleId: string;

const search = async (from: number, to: number, extra = '') =>
  (await guest.call('GET', `/vehicles?destination=manali&pickup=${inDays(from)}&return=${inDays(to)}${extra}`)).body;

before(async () => {
  await prisma.$executeRawUnsafe(
    'TRUNCATE "User", "Destination", "PartnerEnquiry" RESTART IDENTITY CASCADE',
  );
  await prisma.destination.create({
    data: { slug: 'manali', name: 'Manali', state: 'Himachal Pradesh' },
  });
  await prisma.user.create({
    data: {
      email: 'admin@example.com',
      name: 'Admin',
      role: 'ADMIN',
      passwordHash: await hashPassword('correct horse'),
    },
  });
  server = spawn(process.execPath, ['dist/main.js'], {
    stdio: ['ignore', 'ignore', 'inherit'],
    env: {
      ...process.env,
      DATABASE_URL: url,
      PORT: String(PORT),
      PLATFORM_FEE_PAISE: '5000',
      TRUST_PROXY: 'loopback',
      NODE_ENV: 'production',
    },
  });
  for (let i = 0; i < 100; i++) {
    if (await guest.call('GET', '/health').then((r) => r.status === 200, () => false)) return;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error('The server did not start');
});

after(async () => {
  server?.kill();
  await prisma.$disconnect();
});

test('accounts: register, log in, log out', async () => {
  await asha.register('asha');
  await ravi.register('ravi');
  await partner.register('partner');
  assert.match(asha.setCookie, /HttpOnly; Secure; SameSite=Lax/);

  const me = await asha.call('GET', '/auth/me');
  assert.deepEqual(Object.keys(me.body), ['id', 'email', 'name', 'role']);
  assert.equal((await guest.call('GET', '/auth/me')).status, 401);

  const again = { email: 'ASHA@example.com', name: 'x', password: 'correct horse' };
  assert.equal((await guest.call('POST', '/auth/register', again)).status, 409);
  const makeAdmin = { email: 'a@example.com', name: 'x', password: 'correct horse', role: 'ADMIN' };
  assert.equal((await guest.call('POST', '/auth/register', makeAdmin)).status, 400);
  const wrong = { email: 'asha@example.com', password: 'wrong password' };
  assert.equal((await guest.call('POST', '/auth/login', wrong)).status, 401);

  const other = new Client();
  const right = { email: 'asha@example.com', password: 'correct horse' };
  assert.equal((await other.call('POST', '/auth/login', right)).status, 200);
  const oldCookie = other.cookie;
  assert.equal((await other.call('POST', '/auth/logout')).status, 204);
  other.cookie = oldCookie;
  assert.equal((await other.call('GET', '/auth/me')).status, 401);

  await admin.call('POST', '/auth/login', { ...right, email: 'admin@example.com' });
});

test('login attempts are rate limited per visitor', async () => {
  const attacker = new Client();
  const guess = { email: 'asha@example.com', password: 'guess' };
  const statuses: number[] = [];
  for (let i = 0; i < 11; i++) statuses.push((await attacker.call('POST', '/auth/login', guess)).status);
  assert.deepEqual(statuses, [...Array(10).fill(401), 429]);
  assert.equal((await new Client().call('POST', '/auth/login', guess)).status, 401);
});

test('partner enquiries are saved once', async () => {
  for (const email of ['Shop@example.com', 'shop@example.com']) {
    assert.equal((await guest.call('POST', '/partner-enquiries', { email })).status, 202);
  }
  assert.equal((await guest.call('POST', '/partner-enquiries', { email: 'nope' })).status, 400);
  assert.equal((await guest.call('GET', '/admin/partner-enquiries')).status, 401);
  assert.equal((await asha.call('GET', '/admin/partner-enquiries')).status, 403);
  const list = await admin.call('GET', '/admin/partner-enquiries');
  assert.deepEqual(list.body.map((e: { email: string }) => e.email), ['shop@example.com']);
});

test('only a verified partner can list vehicles', async () => {
  const bike = {
    category: 'CRUISER',
    name: 'Classic 350',
    registrationNumber: 'hp 01 ab 1234',
    dailyRatePaise: 120000,
    depositPaise: 300000,
  };
  const application = { businessName: 'Test Rentals', phone: '+919876543210', destination: 'manali' };
  const applied = await partner.call('POST', '/partners', application);
  assert.equal(applied.body.status, 'PENDING');
  assert.equal((await partner.call('POST', '/partners', application)).status, 409);
  assert.equal((await partner.call('POST', '/partners/me/vehicles', bike)).status, 403);
  assert.equal((await asha.call('PATCH', `/admin/partners/${applied.body.id}`, { status: 'VERIFIED' })).status, 403);

  const verified = await admin.call('PATCH', `/admin/partners/${applied.body.id}`, { status: 'VERIFIED' });
  assert.equal(verified.body.status, 'VERIFIED');
  assert.equal(await prisma.auditLog.count({ where: { entityId: applied.body.id } }), 1);

  const created = await partner.call('POST', '/partners/me/vehicles', bike);
  assert.equal(created.status, 201);
  assert.equal(created.body.registrationNumber, 'HP01AB1234');
  assert.equal((await partner.call('POST', '/partners/me/vehicles', bike)).status, 409);
  assert.equal((await partner.call('POST', '/partners/me/vehicles', { ...bike, dailyRatePaise: 0 })).status, 400);
  vehicleId = created.body.id;
});

test('search returns priced vehicles without private details', async () => {
  const [vehicle] = await search(10, 12);
  assert.equal(vehicle.days, 3);
  assert.equal(vehicle.rentalPaise, 360000);
  assert.equal(vehicle.partnerName, 'Test Rentals');
  assert.equal('registrationNumber' in vehicle, false);
  assert.equal((await search(10, 12, '&category=SCOOTER')).length, 0);
  assert.equal((await search(12, 10)).statusCode, 400);
  const badDate = await guest.call('GET', '/vehicles?destination=manali&pickup=2026-02-30&return=2026-03-01');
  assert.equal(badDate.status, 400);
});

test('simultaneous bookings for the same days: exactly one wins', async () => {
  const results = await Promise.all(
    Array.from({ length: 10 }, (_, i) => (i % 2 ? asha : ravi).book(vehicleId, 10, 12)),
  );
  const statuses = results.map((r) => r.status).toSorted();
  assert.deepEqual(statuses, [201, ...Array(9).fill(409)]);

  assert.equal((await search(12, 14)).length, 0);
  assert.equal((await search(13, 14)).length, 1);
  assert.equal((await asha.book(vehicleId, 12, 13)).status, 409);
});

test('repeating a request with the same key makes one booking', async () => {
  const key = crypto.randomUUID();
  const results = await Promise.all(
    Array.from({ length: 5 }, () => asha.book(vehicleId, 20, 20, key)),
  );
  assert.deepEqual(results.map((r) => r.status), Array(5).fill(201));
  assert.equal(new Set(results.map((r) => r.body.id)).size, 1);
  assert.equal(results[0].body.rentalPaise, 120000);
  assert.equal(results[0].body.platformFeePaise, 5000);
  assert.equal((await asha.book(vehicleId, 21, 21, key)).status, 409);
});

test('bad booking requests are refused', async () => {
  assert.equal((await guest.book(vehicleId, 30, 31)).status, 401);
  assert.equal((await partner.book(vehicleId, 30, 31)).status, 400);
  assert.equal((await asha.book(vehicleId, -1, 1)).status, 400);
  assert.equal((await asha.book(vehicleId, 31, 30)).status, 400);
  assert.equal((await asha.book(vehicleId, 30, 60)).status, 400);
  assert.equal((await asha.book(vehicleId, 30, 31, 'short')).status, 400);
  assert.equal((await asha.book(crypto.randomUUID(), 30, 31)).status, 404);
});

test('confirm, cancel and the fee ledger', async () => {
  const { body: booking } = await asha.book(vehicleId, 40, 42);
  const act = (who: Client, action: string) => who.call('POST', `/bookings/${booking.id}/${action}`);

  assert.equal((await ravi.call('GET', '/bookings')).body.some((b: { id: string }) => b.id === booking.id), false);
  assert.equal((await ravi.call('GET', '/partners/me/bookings')).status, 404);
  assert.equal((await act(ravi, 'cancel')).status, 404);
  assert.equal((await act(asha, 'confirm')).status, 403);
  assert.equal((await act(partner, 'confirm')).body.status, 'CONFIRMED');
  assert.equal((await act(partner, 'decline')).status, 409);

  const cancels = await Promise.all([act(asha, 'cancel'), act(partner, 'cancel')]);
  assert.deepEqual(cancels.map((r) => r.status).toSorted(), [200, 409]);

  const entries = await prisma.bookingFeeEntry.findMany({ where: { bookingId: booking.id }, orderBy: { createdAt: 'asc' } });
  assert.deepEqual(entries.map((e) => [e.type, e.amountPaise]), [['ASSESSED', 5000], ['REVERSED', -5000]]);
  const history = await prisma.bookingStatusHistory.findMany({ where: { bookingId: booking.id }, orderBy: { createdAt: 'asc' } });
  assert.deepEqual(history.map((h) => h.status), ['PENDING', 'CONFIRMED', 'CANCELLED']);

  assert.equal((await ravi.book(vehicleId, 40, 42)).status, 201);
});

test('suspending a partner hides their vehicles', async () => {
  const { id } = (await partner.call('GET', '/partners/me')).body;
  await admin.call('PATCH', `/admin/partners/${id}`, { status: 'SUSPENDED' });
  assert.equal((await search(50, 51)).length, 0);
  assert.equal((await asha.book(vehicleId, 50, 51)).status, 404);
  assert.equal((await partner.call('GET', '/partners/me/vehicles')).status, 403);
});
