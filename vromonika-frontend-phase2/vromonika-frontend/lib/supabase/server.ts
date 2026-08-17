import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "@/lib/types/database";

/**
 * Supabase client for use in Server Components, Server Actions, and Route
 * Handlers. Must be created fresh on every call (it reads the current
 * request's cookies), never module-level cached.
 *
 * Uses the modern getAll/setAll cookie API from @supabase/ssr — the older
 * get/set/remove-per-cookie API is deprecated and mismatches current
 * @supabase/ssr type signatures.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // setAll was called from a Server Component that can't write
            // cookies. Safe to ignore because the proxy (middleware) below
            // refreshes the session on every request.
          }
        },
      },
    }
  );
}
