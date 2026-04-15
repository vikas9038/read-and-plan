import type { AuthUser } from '../hooks/use-auth';

const STORAGE_KEY = 'omnipayroll_registered_users';

export interface StoredCredential {
  email: string;
  password: string;
  user: AuthUser;
}

function loadStoredCredentials(): StoredCredential[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredCredential[]) : [];
  } catch {
    return [];
  }
}

function saveCredentials(credentials: StoredCredential[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(credentials));
  } catch {
    // localStorage unavailable (SSR or private mode)
  }
}

export function findUserByCredentials(email: string, password: string): AuthUser | null {
  const credentials = loadStoredCredentials();
  const match = credentials.find(
    (c) => c.email.toLowerCase() === email.toLowerCase() && c.password === password
  );
  return match ? match.user : null;
}

/**
 * Registers a new user and persists to localStorage so credentials survive page refreshes.
 */
export function registerDynamicUser({
  name,
  email,
  password,
  role,
}: {
  name: string;
  email: string;
  password: string;
  role: import('../hooks/use-auth').AuthUser['role'];
}): import('../hooks/use-auth').AuthUser {
  const newUser: import('../hooks/use-auth').AuthUser = {
    id: `user-${Date.now()}`,
    name,
    email,
    role,
    avatar: name
      .split(' ')
      .map((w) => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2),
  };

  const credentials = loadStoredCredentials();
  // Prevent duplicate emails
  const exists = credentials.findIndex((c) => c.email.toLowerCase() === email.toLowerCase());
  if (exists !== -1) {
    credentials[exists] = { email, password, user: newUser };
  } else {
    credentials.push({ email, password, user: newUser });
  }
  saveCredentials(credentials);

  return newUser;
}

/**
 * Returns true if at least one super-admin account has been registered.
 * Used to decide whether to show setup page or login.
 */
export function hasSuperAdminAccount(): boolean {
  const credentials = loadStoredCredentials();
  return credentials.some((c) => c.user.role === 'super-admin');
}
