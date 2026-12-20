import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** True only when real Supabase credentials are configured in env. */
export const isSupabaseConfigured = Boolean(
  url && anonKey && !url.includes("YOUR-PROJECT") && anonKey !== "YOUR-ANON-PUBLIC-KEY"
);

export const ADMIN_EMAIL =
  process.env.NEXT_PUBLIC_ADMIN_EMAIL || "tamimhossain908@gmail.com";

let browserClient: SupabaseClient | null = null;

/** Browser client (admin auth, uploads, CRUD). Null when not configured. */
export function getBrowserSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!browserClient) browserClient = createClient(url!, anonKey!);
  return browserClient;
}

/** Server client with the anon key — public reads only, RLS enforced. */
export function getServerSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  return createClient(url!, anonKey!, { auth: { persistSession: false } });
}
