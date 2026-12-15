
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

  JWT_SECRET: z.string().min(32),

JWT_EXPIRES_IN: z
  .string()
  .regex(
    /^[1-9]\d*(s|m|h|d)$/,
    "JWT_EXPIRES_IN debe tener un formato válido, por ejemplo: 15m, 1h o 7d."
  )
  .default("15m"),

  COOKIE_NAME: z.string().default("portfolio_session"),
});

const parsedEnv = envSchema.safeParse(process.env);
if (
  parsedEnv.success &&
  parsedEnv.data.NODE_ENV === "production" &&
  !parsedEnv.data.FRONTEND_URL.startsWith("https://")
) {
  console.error(
    "Error en las variables de entorno:",
    "FRONTEND_URL debe utilizar HTTPS en producción."
  );

  process.exit(1);
}
if (!parsedEnv.success) {
  console.error(
    "Error en las variables de entorno:",
    parsedEnv.error.flatten().fieldErrors
  );

  process.exit(1);
}

export const env = parsedEnv.data;
