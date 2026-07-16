import { z } from "zod";

export const emailOtpSchema = z.object({
  email: z.string().email("Invalid email address format"),
});

export const verifyOtpSchema = z.object({
  email: z.string().email("Invalid email address format"),
  token: z.string().length(6, "OTP token must be exactly 6 characters"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address format"),
});

export type EmailOtpInput = z.infer<typeof emailOtpSchema>;
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
