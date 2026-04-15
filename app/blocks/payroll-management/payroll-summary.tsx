import classnames from 'classnames';
import style from './payroll-summary.module.css';

export interface PayrollSummaryProps { className?: string; }

const CARDS = [
  { label: 'Total Employees', value: '250' },
  { label: 'Total Earnings', value: '₹28.5L' },
  { label: 'Total Deductions', value: '₹3.7L' },
  { label: 'Net Salary', value: '₹24.8L' },
  { label: 'Status', value: 'Pending' },
];

export function PayrollSummary({ className }: PayrollSummaryProps) {
  return (
    <div className={classnames(style.root, className)}>
      {CARDS.map((c) => (
        <div key={c.label} className={style.card}>
          <div className={style.label}>{c.label}</div>
          <div className={style.value}>{c.value}</div>
        </div>
      ))}
    </div>
  );
}
