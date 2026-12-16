import { execSync } from 'node:child_process';
import { testDatabaseUrl } from './database.js';

execSync('prisma migrate deploy', {
  stdio: 'inherit',
  env: { ...process.env, DATABASE_URL: testDatabaseUrl() },
});
