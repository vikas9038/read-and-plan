import { Eye, RefreshCw } from 'lucide-react';
import classnames from 'classnames';
import style from './payslip-table.module.css';
import { usePayslips } from '../../hooks/use-payslips';
import { usePayroll } from '../../hooks/use-payroll';
import { useAuth } from '../../hooks/use-auth';

export interface PayslipTableProps { className?: string; }

function fmt(n: number) { return `₹${n.toLocaleString('en-IN')}`; }

export function PayslipTable({ className }: PayslipTableProps) {
  const { user } = useAuth();
  const { payslips, generateFromPayroll } = usePayslips(user?.companyId);
  const month = new Date().toISOString().slice(0, 7);
  const { records } = usePayroll(user?.companyId, month);

  function handleGenerate() {
    generateFromPayroll(records.map((r) => ({
      id: r.id,
      employeeId: r.employeeId,
      employeeName: r.employeeName,
      month: r.month,
      netSalary: r.netSalary,
      companyId: r.companyId,
    })));
  }

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.controls}>
        <span className={style.info}>Showing all payslips</span>
        <button className="btn btn-secondary btn-sm" onClick={handleGenerate} type="button">
          <RefreshCw size={14} /> Generate from Payroll
        </button>
      </div>
      {payslips.length === 0 ? (
        <div className={style.empty}>No payslips generated yet. Process payroll first, then generate payslips.</div>
      ) : (
        <div className={style.tableWrapper}>
          <table className={style.table}>
            <thead><tr><th>Employee</th><th>Month</th><th>Net Salary</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {payslips.map((p) => (
                <tr key={p.id}>
                  <td>{p.employeeName}</td>
                  <td>{p.month}</td>
                  <td className={style.netSalary}>{fmt(p.netSalary)}</td>
                  <td><span className={`badge ${p.status === 'generated' ? 'badge-success' : 'badge-warning'}`}>{p.status}</span></td>
                  <td><div className={style.actions}>
                    <button className={style.actionBtn} title="View"><Eye size={14} /></button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
