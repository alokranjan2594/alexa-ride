export interface Env {
  DATABASE_URL: string;
  PORT: number;
  PLATFORM_FEE_PAISE: number;
  TRUST_PROXY: string;
  NODE_ENV: string;
}

/** Fails at startup, rather than on the first request, when configuration is wrong. */
export function validateEnv(raw: Record<string, unknown>): Env {
  const text = (key: string, fallback?: string) => {
    const value = raw[key] === undefined || raw[key] === '' ? fallback : String(raw[key]);
    if (value === undefined) throw new Error(`${key} is required. See apps/api/.env.example.`);
    return value;
  };
  const whole = (key: string, fallback: string) => {
    const value = text(key, fallback);
    if (!/^\d+$/.test(value)) throw new Error(`${key} must be a whole number, got "${value}".`);
    return Number(value);
  };
  return {
    DATABASE_URL: text('DATABASE_URL'),
    PORT: whole('PORT', '4000'),
    PLATFORM_FEE_PAISE: whole('PLATFORM_FEE_PAISE', '5000'),
    TRUST_PROXY: text('TRUST_PROXY', 'loopback'),
    NODE_ENV: text('NODE_ENV', 'development'),
  };
}
