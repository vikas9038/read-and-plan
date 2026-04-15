import { useState, useEffect } from 'react';

export interface Payslip {
  id: string;
  employeeId: string;
  employeeName: string;
  month: string;
  netSalary: number;
  status: 'generated' | 'pending';
  companyId: string;
  generatedAt?: string;
}

const STORAGE_KEY = 'omnipayroll_payslips';

function load(): Payslip[] {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]'); } catch { return []; }
}
function save(items: Payslip[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function usePayslips(companyId?: string) {
  const [payslips, setPayslips] = useState<Payslip[]>([]);

  function reload() {
    let all = load();
    if (companyId) all = all.filter((p) => p.companyId === companyId);
    setPayslips(all);
  }

  useEffect(() => { reload(); }, [companyId]); // eslint-disable-line

  function generateFromPayroll(records: { id: string; employeeId: string; employeeName: string; month: string; netSalary: number; companyId: string }[]) {
    const all = load();
    records.forEach((r) => {
      const slipId = `slip_${r.employeeId}_${r.month}`;
      if (!all.find((p) => p.id === slipId)) {
        all.push({ id: slipId, employeeId: r.employeeId, employeeName: r.employeeName, month: r.month, netSalary: r.netSalary, status: 'generated', companyId: r.companyId, generatedAt: new Date().toISOString() });
      }
    });
    save(all);
    reload();
  }

  return { payslips, generateFromPayroll };
}
