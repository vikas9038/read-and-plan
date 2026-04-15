import { useState, useEffect } from 'react';

export interface Employee {
  id: string;
  code: string;
  name: string;
  email: string;
  phone: string;
  dept: string;
  designation: string;
  joining: string;
  status: string;
  companyId: string;
  // Employment
  branch: string;
  team: string;
  manager: string;
  workType: string;
  employmentType: string;
  // Salary
  monthlyCTC: string;
  basicSalary: string;
  hra: string;
  allowances: string;
  pf: string;
  esi: string;
  professionalTax: string;
  tds: string;
  // Bank
  accountHolder: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  // Tax
  pan: string;
  aadhaar: string;
  tdsApplicable: string;
  // Emergency
  emergencyContact: string;
  emergencyRelation: string;
  emergencyPhone: string;
  emergencyEmail: string;
  // Personal
  dob: string;
  gender: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  address: string;
  createdAt: string;
}

const STORAGE_KEY = 'omnipayroll_employees';

function load(): Employee[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
  } catch {
    return [];
  }
}

function save(employees: Employee[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
}

export function useEmployees(companyId?: string) {
  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    const all = load();
    setEmployees(companyId ? all.filter((e) => e.companyId === companyId) : all);
  }, [companyId]);

  function addEmployee(employee: Employee) {
    const all = load();
    all.push(employee);
    save(all);
    setEmployees(companyId ? all.filter((e) => e.companyId === companyId) : all);
  }

  function removeEmployee(id: string) {
    const all = load().filter((e) => e.id !== id);
    save(all);
    setEmployees(companyId ? all.filter((e) => e.companyId === companyId) : all);
  }

  return { employees, addEmployee, removeEmployee };
}
