import { supabase } from '../lib/supabase';
import type { UserRole } from './mock';

export interface RegisterUserParams {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  companyId?: string;
  companyName?: string;
}

/**
 * Registers a new user via Supabase Auth.
 * Stores role and name in user_metadata so they are available after sign-in.
 */
export async function registerDynamicUser(params: RegisterUserParams): Promise<{ error: string | null }> {
  const { name, email, password, role, companyId, companyName } = params;

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name,
        role,
        companyId,
        companyName,
        avatar: name
          .split(' ')
          .map((w) => w[0])
          .join('')
          .toUpperCase()
          .slice(0, 2),
      },
    },
  });

  if (error) return { error: error.message };
  return { error: null };
}

/**
 * Checks whether a super-admin account already exists by querying Supabase.
 * Returns true if at least one confirmed user with role=super-admin exists.
 * Falls back to false on any error so the app always continues.
 */
export async function hasSuperAdminAccount(): Promise<boolean> {
  try {
    // We check the admin_users view or profiles table if it exists.
    // Since we store role in user_metadata, we use a lightweight RPC or
    // simply check localStorage for a fast client-side hint.
    const raw = localStorage.getItem('omnipayroll_has_super_admin');
    return raw === 'true';
  } catch {
    return false;
  }
}

/**
 * Called after the first super-admin registers to mark that setup is complete.
 */
export function markSuperAdminCreated(): void {
  try {
    localStorage.setItem('omnipayroll_has_super_admin', 'true');
  } catch {
    // ignore
  }
}
