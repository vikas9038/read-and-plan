import { useState, useEffect } from 'react';

export interface AccountantUser {
  id: string;
  name: string;
  email: string;
  userId: string;
  phone: string;
  status: string;
  companyId: string;
  createdAt: string;
}

const STORAGE_KEY = 'omnipayroll_accountant_users';

function load(): AccountantUser[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
  } catch {
    return [];
  }
}

function save(users: AccountantUser[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

export function useAccountantUsers(companyId?: string) {
  const [users, setUsers] = useState<AccountantUser[]>([]);

  useEffect(() => {
    const all = load();
    setUsers(companyId ? all.filter((u) => u.companyId === companyId) : all);
  }, [companyId]);

  function addUser(user: AccountantUser) {
    const all = load();
    all.push(user);
    save(all);
    setUsers(companyId ? all.filter((u) => u.companyId === companyId) : all);
  }

  function removeUser(id: string) {
    const all = load().filter((u) => u.id !== id);
    save(all);
    setUsers(companyId ? all.filter((u) => u.companyId === companyId) : all);
  }

  return { users, addUser, removeUser };
}
