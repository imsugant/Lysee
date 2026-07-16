import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { env } from "./env";

// In-memory Supabase Mock Client for AI Studio preview environment
const createMockSupabaseClient = (): any => {
  const handler: any = {
    get(target: any, prop: string) {
      if (prop === "auth") {
        return {
          getUser: async () => ({
            data: {
              user: {
                id: "demo-user-id-12345",
                email: "ananya@lysee.in",
                user_metadata: {
                  full_name: "Ananya Sharma"
                },
                aud: "authenticated",
                role: "authenticated",
                created_at: new Date().toISOString()
              }
            },
            error: null
          }),
          signInWithOtp: async () => ({ data: { message: "Mock OTP Sent" }, error: null }),
          verifyOtp: async () => ({
            data: {
              user: {
                id: "demo-user-id-12345",
                email: "ananya@lysee.in",
                user_metadata: {
                  full_name: "Ananya Sharma"
                }
              },
              session: { access_token: "mock-token" }
            },
            error: null
          }),
          signOut: async () => ({ error: null })
        };
      }

      if (prop === "from") {
        return (table: string) => {
          let currentData: any = null;

          const defaultTableData: Record<string, any> = {
            profiles: { id: "demo-user-id-12345", email: "ananya@lysee.in", role: "user" },
            addresses: [
              {
                id: "1",
                user_id: "demo-user-id-12345",
                name: "Ananya Sharma",
                phone: "+91 9999988888",
                flat: "402, Signature Heights",
                street: "Road No. 12, Banjara Hills",
                area: "Banjara Hills",
                city: "Hyderabad",
                state: "Telangana",
                pin_code: "500034",
                is_default: true
              }
            ],
            carts: { id: "cart-123", user_id: "demo-user-id-12345" },
            cart_items: [],
            orders: [],
            order_items: [],
            payments: [],
            payment_attempts: [],
            payment_events: []
          };

          currentData = defaultTableData[table] || [];

          const chain: any = {
            then(resolve: any) {
              resolve({ data: currentData, error: null });
            },
            catch(reject: any) {
              // no-op
            }
          };

          const methods = [
            "select", "eq", "order", "in", "limit", "range", "or", "and"
          ];
          
          methods.forEach((method) => {
            chain[method] = (...args: any[]) => chain;
          });

          chain.single = () => {
            if (Array.isArray(currentData)) {
              currentData = currentData[0] || null;
            }
            return chain;
          };

          chain.insert = (item: any) => {
            if (Array.isArray(item)) {
              currentData = item.map((i, idx) => ({ id: `mock-id-${idx}`, ...i }));
            } else {
              currentData = { id: `mock-id-${Math.random().toString(36).substr(2, 9)}`, ...item };
            }
            return chain;
          };

          chain.update = (updates: any) => {
            if (Array.isArray(currentData)) {
              currentData = currentData.map((item: any) => ({ ...item, ...updates }));
            } else if (currentData && typeof currentData === "object") {
              currentData = { ...currentData, ...updates };
            } else {
              currentData = updates;
            }
            return chain;
          };

          chain.delete = () => {
            currentData = Array.isArray(currentData) ? [] : null;
            return chain;
          };

          return chain;
        };
      }

      return undefined;
    }
  };

  return new Proxy({}, handler);
};

const isPlaceholder = () => {
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url || url.includes("placeholder-project") || url === "") {
    return true;
  }
  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:";
  } catch (_) {
    return true;
  }
};

// 1. Browser Client Creator
export const createBrowserClient = () => {
  if (isPlaceholder()) {
    return createMockSupabaseClient();
  }
  return createSupabaseClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
};

// 2. Server client creator (SSR cookie-based)
export const createServerActionClient = () => {
  if (isPlaceholder()) {
    return createMockSupabaseClient();
  }
  return createServerClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        async getAll() {
          const cookieStore = await cookies();
          return cookieStore.getAll();
        },
        async setAll(cookiesToSet) {
          try {
            const cookieStore = await cookies();
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Under Next.js rules, cookieStore.set can only be run inside Server Actions or Route Handlers
          }
        },
      },
    }
  );
};

// 3. Service role/admin client creator (Safe from client exposure)
export const createAdminClient = () => {
  if (isPlaceholder()) {
    return createMockSupabaseClient();
  }
  if (!env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY is required to create Admin Client");
  }
  return createSupabaseClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.SUPABASE_SERVICE_ROLE_KEY,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
};
