import { Eye, Edit } from 'lucide-react';
import classnames from 'classnames';
import style from './payroll-table.module.css';

export interface PayrollTableProps { className?: string; }

const PAYROLL = [
  { name: 'Rahul Sharma', basic: '₹25,000', hra: '₹10,000', allowances: '₹5,000', deductions: '₹2,750', net: '₹37,250' },
  { name: 'Priya Patel', basic: '₹20,000', hra: '₹8,000', allowances: '₹4,000', deductions: '₹2,240', net: '₹29,760' },
  { name: 'Amit Kumar', basic: '₹28,000', hra: '₹11,200', allowances: '₹5,600', deductions: '₹3,556', net: '₹41,244' },
];

export function PayrollTable({ className }: PayrollTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Basic</th><th>HRA</th><th>Allowances</th><th>Deductions</th><th>Net Salary</th><th>Actions</th></tr></thead>
          <tbody>
            {PAYROLL.map((p, i) => (
              <tr key={i}>
                <td>{p.name}</td><td>{p.basic}</td><td>{p.hra}</td><td>{p.allowances}</td><td>{p.deductions}</td>
                <td className={style.netSalary}>{p.net}</td>
                <td style={{ display: 'flex', gap: 4 }}>
                  <button className={style.actionBtn}><Eye /></button>
                  <button className={style.actionBtn}><Edit /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
