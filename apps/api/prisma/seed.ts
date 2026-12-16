import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { hashPassword } from '../src/auth/password.js';
import { PrismaClient } from '../src/generated/prisma/client.js';

// Safe to run again: it only adds what is missing. No demo vehicles or reviews.
const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

await prisma.destination.createMany({
  data: [
    { slug: 'manali', name: 'Manali', state: 'Himachal Pradesh' },
    { slug: 'rishikesh', name: 'Rishikesh', state: 'Uttarakhand' },
    { slug: 'udaipur', name: 'Udaipur', state: 'Rajasthan' },
    { slug: 'pushkar', name: 'Pushkar', state: 'Rajasthan' },
  ],
  skipDuplicates: true,
});
console.log('Destinations ready.');

const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (ADMIN_EMAIL && ADMIN_PASSWORD) {
  if (ADMIN_PASSWORD.length < 10) throw new Error('ADMIN_PASSWORD needs at least 10 characters.');
  const { count } = await prisma.user.createMany({
    data: {
      email: ADMIN_EMAIL.trim().toLowerCase(),
      name: 'Admin',
      role: 'ADMIN',
      passwordHash: await hashPassword(ADMIN_PASSWORD),
    },
    skipDuplicates: true,
  });
  console.log(count ? 'Admin created.' : 'That email already has an account; left unchanged.');
}

await prisma.$disconnect();
