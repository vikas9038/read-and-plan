import { MOCK_USER, type UserRole } from '../data/mock';

export function useRole(): UserRole {
  return MOCK_USER.role;
}

export function useCurrentUser() {
  return MOCK_USER;
}
