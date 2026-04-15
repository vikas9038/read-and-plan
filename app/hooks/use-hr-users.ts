import { useState, useEffect } from 'react';

export interface HrUser {
  id: string;
  name: string;
  email: string;
  userId: string;
  phone: string;
  status: string;
  assignedTo: string;
  companyId: string;
  createdAt: string;
}

const STORAGE_KEY = 'omnipayroll_hr_users';

function load(): HrUser[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
  } catch {
    return [];
  }
}

function save(users: HrUser[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

export function useHrUsers(companyId?: string) {
  const [users, setUsers] = useState<HrUser[]>([]);

  useEffect(() => {
    const all = load();
    setUsers(companyId ? all.filter((u) => u.companyId === companyId) : all);
  }, [companyId]);

  function addUser(user: HrUser) {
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
