import { useAuth } from './use-auth';
import type { UserRole } from '../data/mock';

export function useRole(): UserRole {
  const { user } = useAuth();
  return user?.role ?? 'employee';
}

export function useCurrentUser() {
  const { user } = useAuth();
  return user ?? { id: '', name: 'Guest', email: '', role: 'employee' as UserRole, avatar: 'G' };
}
