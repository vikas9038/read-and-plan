import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// Try Vite-injected env vars first (client-side), then fall back to nothing.
// For server-side usage, use createSupabaseClient() with explicit credentials.
const supabaseUrl: string =
  import.meta.env.VITE_SUPABASE_URL ||
  import.meta.env.VITE_PUBLIC_SUPABASE_URL ||
  '';

const supabaseAnonKey: string =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY ||
  '';

const supabaseServiceRoleKey: string =
  import.meta.env.VITE_SUPABASE_SERVICE_ROLE_KEY || '';

if (supabaseUrl) {
  console.info('[supabase] Connecting to:', supabaseUrl);
}

const resolvedUrl = supabaseUrl || 'https://placeholder.supabase.co';
const resolvedKey = supabaseAnonKey || 'placeholder-anon-key';

/** Standard anon client — used everywhere for regular auth operations. */
export const supabase = createClient(resolvedUrl, resolvedKey);

export { supabaseUrl, supabaseAnonKey, supabaseServiceRoleKey };

/** Returns true when Supabase env vars are properly configured. */
export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl && supabaseAnonKey);
}

/**
 * Creates a Supabase client with explicit credentials.
 * Use this when you have credentials passed from a server loader.
 */
export function createSupabaseClient(url: string, anonKey: string): SupabaseClient {
  return createClient(url, anonKey);
}

/**
 * Admin client using the service-role key.
 * Required for privileged operations like listing/deleting all users.
 * Returns null when the service-role key is not configured.
 */
export function getAdminClient() {
  if (!supabaseServiceRoleKey || !supabaseUrl) return null;
  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
