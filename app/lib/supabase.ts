import { createClient } from '@supabase/supabase-js';

const supabaseUrl: string =
  (typeof import.meta !== 'undefined' && (import.meta.env?.VITE_SUPABASE_URL as string)) ||
  (typeof process !== 'undefined' && process.env?.SUPABASE_URL) ||
  '';

const supabaseAnonKey: string =
  (typeof import.meta !== 'undefined' && (import.meta.env?.VITE_SUPABASE_ANON_KEY as string)) ||
  (typeof process !== 'undefined' && process.env?.SUPABASE_ANON_KEY) ||
  '';

const supabaseServiceRoleKey: string =
  (typeof import.meta !== 'undefined' && (import.meta.env?.VITE_SUPABASE_SERVICE_ROLE_KEY as string)) ||
  '';

/** Standard anon client — used everywhere for regular auth operations. */
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder',
);

/**
 * Admin client using the service-role key.
 * Required for privileged operations like listing/deleting all users.
 * Returns null when the service-role key is not configured.
 */
export function getAdminClient() {
  if (!supabaseServiceRoleKey || supabaseServiceRoleKey === 'placeholder_service_role_key') {
    return null;
  }
  return createClient(supabaseUrl || 'https://placeholder.supabase.co', supabaseServiceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
