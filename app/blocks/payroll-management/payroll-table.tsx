import { useState } from 'react';
import { Eye, RefreshCw } from 'lucide-react';
import classnames from 'classnames';
import style from './payroll-table.module.css';
import { usePayroll } from '../../hooks/use-payroll';
import { useEmployees } from '../../hooks/use-employees';
import { useAuth } from '../../hooks/use-auth';

export interface PayrollTableProps { className?: string; }

function currentMonth() { return new Date().toISOString().slice(0, 7); }
function fmt(n: number) { return `₹${n.toLocaleString('en-IN')}`; }

export function PayrollTable({ className }: PayrollTableProps) {
  const { user } = useAuth();
  const { employees } = useEmployees(user?.companyId);
  const [month, setMonth] = useState(currentMonth());
  const { records, generatePayroll, updateStatus } = usePayroll(user?.companyId, month);

  function handleGenerate() {
    if (employees.length === 0) return;
    generatePayroll(employees as Parameters<typeof generatePayroll>[0], month);
  }

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.controls}>
        <input
          type="month"
          className={style.monthInput}
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        />
        <button className="btn btn-secondary btn-sm" onClick={handleGenerate} type="button">
          <RefreshCw size={14} /> Generate Payroll
        </button>
      </div>
      {records.length === 0 ? (
        <div className={style.empty}>
          {employees.length === 0
            ? 'No employees found. Add employees first.'
            : 'Click “Generate Payroll” to process payroll for the selected month.'}
        </div>
      ) : (
        <div className={style.tableWrapper}>
          <table className={style.table}>
            <thead>
              <tr><th>Employee</th><th>Basic</th><th>HRA</th><th>Allowances</th><th>PF</th><th>ESI</th><th>TDS</th><th>Prof. Tax</th><th>Net Salary</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {records.map((p) => (
                <tr key={p.id}>
                  <td>{p.employeeName}</td>
                  <td>{fmt(p.basic)}</td><td>{fmt(p.hra)}</td><td>{fmt(p.allowances)}</td>
                  <td>{fmt(p.pf)}</td><td>{fmt(p.esi)}</td><td>{fmt(p.tds)}</td><td>{fmt(p.professionalTax)}</td>
                  <td className={style.netSalary}>{fmt(p.netSalary)}</td>
                  <td><span className={`badge ${p.status === 'approved' ? 'badge-success' : p.status === 'locked' ? 'badge-info' : 'badge-warning'}`}>{p.status}</span></td>
                  <td style={{ display: 'flex', gap: 4 }}>
                    <button className={style.actionBtn} onClick={() => updateStatus(p.id, 'approved')} title="Approve"><Eye size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
