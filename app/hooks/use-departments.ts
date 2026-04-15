import { useState, useEffect } from 'react';

export interface Department {
  id: string;
  name: string;
  code: string;
  description: string;
  companyId: string;
  createdAt: string;
}

const STORAGE_KEY = 'omnipayroll_departments';

function load(): Department[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
  } catch {
    return [];
  }
}

function save(items: Department[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function useDepartments(companyId?: string) {
  const [departments, setDepartments] = useState<Department[]>([]);

  useEffect(() => {
    const all = load();
    setDepartments(companyId ? all.filter((d) => d.companyId === companyId) : all);
  }, [companyId]);

  function addDepartment(dept: Department) {
    const all = load();
    all.push(dept);
    save(all);
    setDepartments(companyId ? all.filter((d) => d.companyId === companyId) : all);
  }

  function removeDepartment(id: string) {
    const all = load().filter((d) => d.id !== id);
    save(all);
    setDepartments(companyId ? all.filter((d) => d.companyId === companyId) : all);
  }

  return { departments, addDepartment, removeDepartment };
}
