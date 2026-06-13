type EnvShape = {
  PORT: number;
  NODE_ENV: string;
  DATABASE_URL: string;
  JWT_SECRET: string;
  JWT_EXPIRES_IN: string;
  OPENAI_API_KEY?: string;
  OPENAI_MODEL: string;
  API_PUBLIC_BASE_URL: string;
  COQUI_SERVICE_URL: string;
  COQUI_PUBLIC_BASE_URL: string;
};

export function validateEnv(config: Record<string, unknown>): EnvShape {
  const required = ['DATABASE_URL', 'JWT_SECRET'];
  const missing = required.filter((key) => !config[key]);

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }

  return {
    PORT: Number(config.PORT ?? 3000),
    NODE_ENV: String(config.NODE_ENV ?? 'development'),
    DATABASE_URL: String(config.DATABASE_URL),
    JWT_SECRET: String(config.JWT_SECRET),
    JWT_EXPIRES_IN: String(config.JWT_EXPIRES_IN ?? '7d'),
    OPENAI_API_KEY: config.OPENAI_API_KEY ? String(config.OPENAI_API_KEY) : undefined,
    OPENAI_MODEL: String(config.OPENAI_MODEL ?? 'gpt-4o'),
    API_PUBLIC_BASE_URL: String(config.API_PUBLIC_BASE_URL ?? `http://10.0.2.2:${Number(config.PORT ?? 3000)}`),
    COQUI_SERVICE_URL: String(config.COQUI_SERVICE_URL ?? 'http://127.0.0.1:8001'),
    COQUI_PUBLIC_BASE_URL: String(config.COQUI_PUBLIC_BASE_URL ?? 'http://10.0.2.2:8001'),
  };
}
