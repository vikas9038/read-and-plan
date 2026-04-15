import { useState, useEffect } from 'react';

export type PayrollStatus = 'pending' | 'approved' | 'locked' | 'paid';

export interface PayrollRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  basic: number;
  hra: number;
  allowances: number;
  pf: number;
  esi: number;
  tds: number;
  professionalTax: number;
  netSalary: number;
  month: string; // YYYY-MM
  status: PayrollStatus;
  companyId: string;
}

const STORAGE_KEY = 'omnipayroll_payroll';

function load(): PayrollRecord[] {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]'); } catch { return []; }
}
function save(items: PayrollRecord[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function usePayroll(companyId?: string, month?: string) {
  const [records, setRecords] = useState<PayrollRecord[]>([]);

  function reload() {
    let all = load();
    if (companyId) all = all.filter((r) => r.companyId === companyId);
    if (month) all = all.filter((r) => r.month === month);
    setRecords(all);
  }

  useEffect(() => { reload(); }, [companyId, month]); // eslint-disable-line

  function generatePayroll(employees: { id: string; name: string; monthlyCTC: string; basicSalary: string; hra: string; allowances: string; pf: string; esi: string; tds: string; professionalTax: string }[], targetMonth: string) {
    const all = load();
    const newRecords: PayrollRecord[] = employees.map((emp) => ({
      id: `pay_${emp.id}_${targetMonth}`,
      employeeId: emp.id,
      employeeName: emp.name,
      basic: parseFloat(emp.basicSalary) || 0,
      hra: parseFloat(emp.hra) || 0,
      allowances: parseFloat(emp.allowances) || 0,
      pf: parseFloat(emp.pf) || 0,
      esi: parseFloat(emp.esi) || 0,
      tds: parseFloat(emp.tds) || 0,
      professionalTax: parseFloat(emp.professionalTax) || 0,
      netSalary:
        (parseFloat(emp.basicSalary) || 0) +
        (parseFloat(emp.hra) || 0) +
        (parseFloat(emp.allowances) || 0) -
        (parseFloat(emp.pf) || 0) -
        (parseFloat(emp.esi) || 0) -
        (parseFloat(emp.tds) || 0) -
        (parseFloat(emp.professionalTax) || 0),
      month: targetMonth,
      status: 'pending',
      companyId: companyId ?? '',
    }));
    // Merge: skip duplicates
    newRecords.forEach((nr) => {
      if (!all.find((r) => r.id === nr.id)) all.push(nr);
    });
    save(all);
    reload();
  }

  function updateStatus(id: string, status: PayrollStatus) {
    const all = load();
    const idx = all.findIndex((r) => r.id === id);
    if (idx >= 0) all[idx].status = status;
    save(all);
    reload();
  }

  function approveAll() {
    const all = load();
    all.forEach((r) => {
      if (r.companyId === companyId && r.status === 'pending') r.status = 'approved';
    });
    save(all);
    reload();
  }

  const totals = {
    employees: records.length,
    earnings: records.reduce((s, r) => s + r.basic + r.hra + r.allowances, 0),
    deductions: records.reduce((s, r) => s + r.pf + r.esi + r.tds + r.professionalTax, 0),
    netSalary: records.reduce((s, r) => s + r.netSalary, 0),
  };

  return { records, totals, generatePayroll, updateStatus, approveAll };
}
