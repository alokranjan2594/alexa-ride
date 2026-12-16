import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  // Empty is fine for `prisma generate`, which never connects.
  datasource: { url: process.env.DATABASE_URL ?? '' },
});
