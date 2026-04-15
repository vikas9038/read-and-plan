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
 * Checks whether a super-admin account already exists.
 * Uses a lightweight localStorage flag set after first signup.
 */
export async function hasSuperAdminAccount(): Promise<boolean> {
  try {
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
