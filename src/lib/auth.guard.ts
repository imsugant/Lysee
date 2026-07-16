import { createServerActionClient } from "./supabase";
import { AuthenticationError } from "./errors";

export const getSessionUser = async () => {
  const supabase = createServerActionClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) {
    return null;
  }
  return user;
};

export const requireUser = async () => {
  const user = await getSessionUser();
  if (!user) {
    throw new AuthenticationError("Authentication required to access this resource.");
  }
  return user;
};

export const requireAdmin = async () => {
  const user = await requireUser();
  const supabase = createServerActionClient();
  
  const { data: profile, error } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (error || !profile || profile.role !== "admin") {
    throw new AuthenticationError("Forbidden: Administrator privileges required.");
  }
  return user;
};

export const requireOwner = async (resourceUserId: string) => {
  const user = await requireUser();
  
  if (user.id === resourceUserId) {
    return user;
  }

  const supabase = createServerActionClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role === "admin") {
    return user;
  }

  throw new AuthenticationError("Forbidden: You are not authorized to view or modify this resource.");
};
