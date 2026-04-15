import { createClient } from '@supabase/supabase-js';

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
} else {
  console.error(
    '[supabase] VITE_SUPABASE_URL is not set. ' +
    'Save the secret and restart the dev server.'
  );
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
