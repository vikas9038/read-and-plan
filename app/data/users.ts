/**
 * Mock user credentials for demo login.
 * Each entry maps an email to a user profile returned on successful login.
 */
import type { AuthUser } from '../hooks/use-auth';

export interface MockCredential {
  email: string;
  password: string;
  user: AuthUser;
}

export const MOCK_CREDENTIALS: MockCredential[] = [
  {
    email: 'superadmin@omnipayroll.com',
    password: 'password123',
    user: {
      id: 'user-1',
      name: 'Alex Thompson',
      email: 'superadmin@omnipayroll.com',
      role: 'super-admin',
      avatar: 'AT',
    },
  },
  {
    email: 'admin@acmecorp.com',
    password: 'password123',
    user: {
      id: 'user-2',
      name: 'Sarah Mitchell',
      email: 'admin@acmecorp.com',
      role: 'company-admin',
      companyId: 'company-1',
      companyName: 'Acme Corp',
      avatar: 'SM',
    },
  },
  {
    email: 'hr@acmecorp.com',
    password: 'password123',
    user: {
      id: 'user-3',
      name: 'James Carter',
      email: 'hr@acmecorp.com',
      role: 'hr',
      companyId: 'company-1',
      companyName: 'Acme Corp',
      avatar: 'JC',
    },
  },
  {
    email: 'accountant@acmecorp.com',
    password: 'password123',
    user: {
      id: 'user-4',
      name: 'Priya Sharma',
      email: 'accountant@acmecorp.com',
      role: 'accountant',
      companyId: 'company-1',
      companyName: 'Acme Corp',
      avatar: 'PS',
    },
  },
  {
    email: 'employee@acmecorp.com',
    password: 'password123',
    user: {
      id: 'user-5',
      name: 'Daniel Lee',
      email: 'employee@acmecorp.com',
      role: 'employee',
      companyId: 'company-1',
      companyName: 'Acme Corp',
      avatar: 'DL',
    },
  },
];

export function findUserByCredentials(email: string, password: string): AuthUser | null {
  const match = MOCK_CREDENTIALS.find(
    (c) => c.email.toLowerCase() === email.toLowerCase() && c.password === password
  );
  return match ? match.user : null;
}

/**
 * Registers a new dynamic user at runtime (e.g. from the signup form).
 * Adds the credential to the in-memory list so subsequent logins succeed.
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
    id: `user-dyn-${Date.now()}`,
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

  // Add to in-memory credentials so login validation works in the same session
  MOCK_CREDENTIALS.push({ email, password, user: newUser });

  return newUser;
}
