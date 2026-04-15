import { createClient } from '@supabase/supabase-js';

// Vite exposes only VITE_-prefixed env vars to the browser.
// The project stores SUPABASE_URL / SUPABASE_ANON_KEY without the VITE_ prefix,
// so we read them from import.meta.env using both conventions.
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

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    '[supabase] Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. ' +
    'Add these secrets with the VITE_ prefix so Vite can expose them to the browser.'
  );
}

/** Standard anon client — used everywhere for regular auth operations. */
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key',
);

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
