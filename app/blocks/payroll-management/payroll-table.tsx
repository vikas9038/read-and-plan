import { Eye, Edit } from 'lucide-react';
import classnames from 'classnames';
import style from './payroll-table.module.css';

export interface PayrollTableProps { className?: string; }

const PAYROLL = [
  { name: 'Rahul Sharma', basic: '₹25,000', hra: '₹10,000', allowances: '₹5,000', pf: '₹1,800', esi: '₹750', tds: '₹0', tax: '₹200', net: '₹37,250', status: 'pending' },
  { name: 'Priya Patel', basic: '₹20,000', hra: '₹8,000', allowances: '₹4,000', pf: '₹1,440', esi: '₹600', tds: '₹0', tax: '₹200', net: '₹29,760', status: 'pending' },
  { name: 'Amit Kumar', basic: '₹28,000', hra: '₹11,200', allowances: '₹5,600', pf: '₹2,016', esi: '₹840', tds: '₹500', tax: '₹200', net: '₹41,244', status: 'pending' },
];

export function PayrollTable({ className }: PayrollTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Basic</th><th>HRA</th><th>Allowances</th><th>PF</th><th>ESI</th><th>TDS</th><th>Prof. Tax</th><th>Net Salary</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {PAYROLL.map((p, i) => (
              <tr key={i}>
                <td>{p.name}</td><td>{p.basic}</td><td>{p.hra}</td><td>{p.allowances}</td>
                <td>{p.pf}</td><td>{p.esi}</td><td>{p.tds}</td><td>{p.tax}</td>
                <td className={style.netSalary}>{p.net}</td>
                <td><span className="badge badge-warning">{p.status}</span></td>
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
