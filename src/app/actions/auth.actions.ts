"use server";

import { authService } from "@/lib/services/auth.service";
import { emailOtpSchema, verifyOtpSchema } from "@/lib/validation/auth.schema";
import { getSessionUser } from "@/lib/auth.guard";

export async function signInWithOtpAction(formData: { email: string }) {
  try {
    const validated = emailOtpSchema.parse(formData);
    const result = await authService.signInWithOtp(validated.email);
    return { success: true, message: result.message };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Authentication request failed",
    };
  }
}

export async function verifyOtpAction(formData: { email: string; token: string }) {
  try {
    const validated = verifyOtpSchema.parse(formData);
    await authService.verifyOtp(validated.email, validated.token);
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Verifying OTP token failed",
    };
  }
}

export async function signOutAction() {
  try {
    const user = await getSessionUser();
    await authService.signOut(user?.id);
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Sign out request failed",
    };
  }
}
