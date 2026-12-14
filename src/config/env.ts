import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().max(65535).default(5000),
  DB_NAME: z.string().trim().min(1, "DB_NAME is required"),
  MONGODB_URI: z.string().trim().min(1, "MONGODB_URI is required"),
  CORS_ORIGIN: z.string().trim().default("*"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  const details = parsed.error.issues
    .map((issue) => `  - ${issue.path.join(".") || "(root)"}: ${issue.message}`)
    .join("\n");
  throw new Error(`Invalid environment configuration:\n${details}`);
}

const config = parsed.data;

export const env = {
  NODE_ENV: config.NODE_ENV,
  isProduction: config.NODE_ENV === "production",
  isTest: config.NODE_ENV === "test",
  PORT: config.PORT,
  DB_NAME: config.DB_NAME,
  MONGODB_URI: config.MONGODB_URI,
  CORS_ORIGINS: config.CORS_ORIGIN.split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
} as const;
