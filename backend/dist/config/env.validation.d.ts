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
export declare function validateEnv(config: Record<string, unknown>): EnvShape;
export {};
