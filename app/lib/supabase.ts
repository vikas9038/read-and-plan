import { createClient } from '@supabase/supabase-js';

// Vite exposes only VITE_-prefixed env vars to the browser at build time.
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
  console.error(
    '[supabase] Missing environment variables.\n' +
    '  VITE_SUPABASE_URL    =', supabaseUrl || '(empty)',
    '\n  VITE_SUPABASE_ANON_KEY =', supabaseAnonKey ? '(set)' : '(empty)',
    '\nEnsure these secrets are saved with the VITE_ prefix and the dev server is restarted.'
  );
}

/** Resolved Supabase project URL — logged on init for debugging. */
const resolvedUrl = supabaseUrl || 'https://placeholder.supabase.co';
const resolvedKey = supabaseAnonKey || 'placeholder-anon-key';

console.info('[supabase] Using URL:', resolvedUrl);

/** Standard anon client — used everywhere for regular auth operations. */
export const supabase = createClient(resolvedUrl, resolvedKey);

export { supabaseUrl, supabaseAnonKey, supabaseServiceRoleKey };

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
