import { Eye, Download } from 'lucide-react';
import classnames from 'classnames';
import style from './payslip-table.module.css';

export interface PayslipTableProps { className?: string; }

const PAYSLIPS = [
  { employee: 'Rahul Sharma', month: 'December 2025', net: '₹37,250', status: 'generated' },
  { employee: 'Priya Patel', month: 'December 2025', net: '₹29,760', status: 'generated' },
  { employee: 'Amit Kumar', month: 'December 2025', net: '₹41,244', status: 'generated' },
];

export function PayslipTable({ className }: PayslipTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Month</th><th>Net Salary</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {PAYSLIPS.map((p, i) => (
              <tr key={i}>
                <td>{p.employee}</td><td>{p.month}</td>
                <td className={style.netSalary}>{p.net}</td>
                <td><span className="badge badge-success">{p.status}</span></td>
                <td><div className={style.actions}>
                  <button className={style.actionBtn}><Eye /></button>
                  <button className={style.actionBtn}><Download /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
