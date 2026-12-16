import 'dotenv/config';

/** The tests wipe this database, so refuse anything not clearly meant for that. */
export function testDatabaseUrl(): string {
  const url = process.env.TEST_DATABASE_URL;
  if (!url || !new URL(url).pathname.endsWith('_test')) {
    throw new Error('Set TEST_DATABASE_URL to a database whose name ends in _test.');
  }
  return url;
}
