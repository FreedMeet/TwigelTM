import 'dotenv/config';

function getEnvVar(key: string): string {
    const value = process.env[key];
    if (!value) {
        throw new Error(`❌ Missing required environment variable: ${key}`);
    }
    return value;
}

export const env = {
    jwt: {
        accessSecret: getEnvVar('JWT_ACCESS_SECRET'),
        refreshSecret: getEnvVar('JWT_REFRESH_SECRET'),
    },
    database: {
        url: getEnvVar('DATABASE_URL'),
    },
    server: {
        port: parseInt(process.env["PORT"] || '3000', 10),
    },
};