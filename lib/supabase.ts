import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Supabase is used ONLY for calculator reference data, newsletter signups,
// and contact form submissions. Articles live as MDX files in the repo.
//
// No keys are stored in this repo: both values come from environment
// variables (set in the Vercel dashboard or a local .env.local, which is
// git-ignored and never committed).
let client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (client) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  client = createClient(url, anonKey);
  return client;
}
