import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().optional(),
  DB_HOST: z.string().optional(),
  DB_PORT: z.string().optional(),
  DB_NAME: z.string().optional(),
  DB_USER: z.string().optional(),
  DB_PASS: z.string().optional(),
  R2_ENDPOINT: z.string().min(1, "R2_ENDPOINT is required"),
  R2_BUCKET_NAME: z.string().min(1, "R2_BUCKET_NAME is required"),
  R2_PUBLIC_URL: z.string().min(1, "R2_PUBLIC_URL is required"),
  R2_ACCESS_KEY_ID: z.string().min(1, "R2_ACCESS_KEY_ID is required"),
  R2_SECRET_ACCESS_KEY: z.string().min(1, "R2_SECRET_ACCESS_KEY is required"),
  AUTH_SECRET: z.string().min(1, "AUTH_SECRET is required"),
  APP_URL: z.string().default("http://localhost:3000"),
});

let parsedEnv: z.infer<typeof envSchema> | null = null;

function getEnv() {
  if (parsedEnv) return parsedEnv;
  try {
    parsedEnv = envSchema.parse(process.env);
    return parsedEnv;
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error("❌ Invalid environment variables:", error.flatten().fieldErrors);
      throw new Error("Invalid environment variables");
    }
    throw error;
  }
}

export const env = {
  DATABASE_URL: () => getEnv().DATABASE_URL,
  DB_HOST: () => getEnv().DB_HOST,
  DB_PORT: () => getEnv().DB_PORT,
  DB_NAME: () => getEnv().DB_NAME,
  DB_USER: () => getEnv().DB_USER,
  DB_PASS: () => getEnv().DB_PASS,
  R2_ENDPOINT: () => getEnv().R2_ENDPOINT,
  R2_BUCKET_NAME: () => getEnv().R2_BUCKET_NAME,
  R2_PUBLIC_URL: () => getEnv().R2_PUBLIC_URL,
  R2_ACCESS_KEY_ID: () => getEnv().R2_ACCESS_KEY_ID,
  R2_SECRET_ACCESS_KEY: () => getEnv().R2_SECRET_ACCESS_KEY,
  AUTH_SECRET: () => getEnv().AUTH_SECRET,
  APP_URL: () => getEnv().APP_URL,
};
