import { Eye, Download } from 'lucide-react';
import classnames from 'classnames';
import style from './payslip-list.module.css';

export interface PayslipListProps { className?: string; }

const PAYSLIPS = [
  { month: 'December 2025', net: '₹37,250', earnings: '₹40,000', deductions: '₹2,750', status: 'generated' },
  { month: 'November 2025', net: '₹37,250', earnings: '₹40,000', deductions: '₹2,750', status: 'generated' },
  { month: 'October 2025', net: '₹35,450', earnings: '₹38,200', deductions: '₹2,750', status: 'generated' },
  { month: 'September 2025', net: '₹35,450', earnings: '₹38,200', deductions: '₹2,750', status: 'generated' },
];

export function PayslipList({ className }: PayslipListProps) {
  return (
    <div className={classnames(style.root, className)}>
      {PAYSLIPS.map((p, i) => (
        <div key={i} className={style.item}>
          <div className={style.left}>
            <h4>{p.month}</h4>
            <p>Earnings: {p.earnings} · Deductions: {p.deductions}</p>
          </div>
          <div className={style.net}>{p.net}</div>
          <div className={style.actions}>
            <span className="badge badge-success">{p.status}</span>
            <button className="btn btn-secondary btn-sm"><Eye size={14} /> View</button>
            <button className="btn btn-secondary btn-sm"><Download size={14} /> PDF</button>
          </div>
        </div>
      ))}
    </div>
  );
}
