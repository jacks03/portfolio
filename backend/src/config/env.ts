
import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  PORT: z.coerce
    .number()
    .int()
    .positive()
    .default(4000),

  FRONTEND_URL: z
    .string()
    .url()
    .default("http://localhost:5173"),

  DATABASE_URL: z
  .string()
  .url()
  .startsWith("postgresql://"),

  JWT_SECRET: z
    .string()
    .min(32)
    .default("development-only-secret-change-before-production-123456"),

  JWT_EXPIRES_IN: z.string().default("15m"),

  COOKIE_NAME: z.string().default("portfolio_session"),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error(
    "Error en las variables de entorno:",
    parsedEnv.error.flatten().fieldErrors
  );

  process.exit(1);
}

export const env = parsedEnv.data;
