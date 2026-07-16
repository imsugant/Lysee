import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url("NEXT_PUBLIC_SUPABASE_URL must be a valid URL").default("https://placeholder-project.supabase.co"),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1, "NEXT_PUBLIC_SUPABASE_ANON_KEY is required").default("placeholder-anon-key"),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1, "SUPABASE_SERVICE_ROLE_KEY is required").optional(),
  RAZORPAY_KEY_ID: z.string().min(1, "RAZORPAY_KEY_ID is required").optional(),
  RAZORPAY_KEY_SECRET: z.string().min(1, "RAZORPAY_KEY_SECRET is required").optional(),
  RAZORPAY_WEBHOOK_SECRET: z.string().min(1, "RAZORPAY_WEBHOOK_SECRET is required").optional(),
  RESEND_API_KEY: z.string().min(1, "RESEND_API_KEY is required").optional(),
  RESEND_FROM_EMAIL: z.string().email("RESEND_FROM_EMAIL must be a valid email").optional(),
  SITE_URL: z.string().url("SITE_URL must be a valid URL").default("http://localhost:3000"),
});

const isValidUrl = (val: string | undefined): boolean => {
  if (!val) return false;
  try {
    new URL(val);
    return true;
  } catch {
    return false;
  }
};

const getRawEnv = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const siteUrl = process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL;

  return {
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_SUPABASE_URL: isValidUrl(supabaseUrl) ? supabaseUrl : undefined,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || undefined,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY || undefined,
    RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID || undefined,
    RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET || undefined,
    RAZORPAY_WEBHOOK_SECRET: process.env.RAZORPAY_WEBHOOK_SECRET || undefined,
    RESEND_API_KEY: process.env.RESEND_API_KEY || undefined,
    RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL || undefined,
    SITE_URL: isValidUrl(siteUrl) ? siteUrl : "http://localhost:3000",
  };
};

const rawEnv = getRawEnv();
const parsed = envSchema.safeParse(rawEnv);

if (!parsed.success) {
  const isServer = typeof window === "undefined";
  // Only raise exception on server side, client side gets bundled
  if (isServer) {
    const errorDetails = JSON.stringify(parsed.error.format(), null, 2);
    console.error("❌ Environment configuration failed:\n", errorDetails);
    throw new Error(`[Env Startup Failure] Invalid environment configurations:\n${errorDetails}`);
  }
}

if (typeof window === "undefined" && !rawEnv.SUPABASE_SERVICE_ROLE_KEY) {
  console.warn("⚠️ SUPABASE_SERVICE_ROLE_KEY is not defined on the server side.");
}

export const env = parsed.success
  ? parsed.data
  : (rawEnv as unknown as z.infer<typeof envSchema>);
