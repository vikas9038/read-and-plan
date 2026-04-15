import { useState, useEffect } from 'react';

export interface Branch {
  id: string;
  name: string;
  code: string;
  location: string;
  address: string;
  companyId: string;
  createdAt: string;
}

const STORAGE_KEY = 'omnipayroll_branches';

function load(): Branch[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
  } catch {
    return [];
  }
}

function save(items: Branch[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function useBranches(companyId?: string) {
  const [branches, setBranches] = useState<Branch[]>([]);

  useEffect(() => {
    const all = load();
    setBranches(companyId ? all.filter((b) => b.companyId === companyId) : all);
  }, [companyId]);

  function addBranch(branch: Branch) {
    const all = load();
    all.push(branch);
    save(all);
    setBranches(companyId ? all.filter((b) => b.companyId === companyId) : all);
  }

  function removeBranch(id: string) {
    const all = load().filter((b) => b.id !== id);
    save(all);
    setBranches(companyId ? all.filter((b) => b.companyId === companyId) : all);
  }

  return { branches, addBranch, removeBranch };
}
