import { createServerActionClient } from "../supabase";
import { AuthenticationError } from "../errors";
import { auditService } from "./audit.service";
import { userRepository } from "../repositories/user.repository";

export const authService = {
  signInWithOtp: async (email: string) => {
    const supabase = createServerActionClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
      },
    });

    if (error) {
      throw new AuthenticationError(`OTP generation failed: ${error.message}`);
    }

    await auditService.logAction("SIGN_IN_OTP_REQUESTED", email);
    return { success: true, message: "One-time passcode sent to email" };
  },

  verifyOtp: async (email: string, token: string) => {
    const supabase = createServerActionClient();
    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token,
      type: "email",
    });

    if (error || !data.user) {
      throw new AuthenticationError(`Passcode verification failed: ${error?.message || "Invalid OTP"}`);
    }

    // Auto-create profile if missing
    const user = data.user;
    const existingProfile = await userRepository.getProfileById(user.id);
    if (!existingProfile) {
      await userRepository.createProfile({
        id: user.id,
        email: user.email || email,
        name: user.user_metadata?.full_name || null,
        role: "user",
      });
    }

    await auditService.logAction("SIGN_IN_OTP_VERIFIED", user.id, { email });
    return { user: data.user, session: data.session };
  },

  signOut: async (userId?: string) => {
    const supabase = createServerActionClient();
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw new AuthenticationError(`Logout failed: ${error.message}`);
    }
    if (userId) {
      await auditService.logAction("SIGN_OUT", userId);
    }
    return { success: true };
  }
};
