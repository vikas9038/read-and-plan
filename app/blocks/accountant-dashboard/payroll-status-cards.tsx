import { Clock, CheckCircle, Users, DollarSign } from 'lucide-react';
import classnames from 'classnames';
import style from './payroll-status-cards.module.css';

export interface PayrollStatusCardsProps { className?: string; }

const CARDS = [
  { label: 'Pending Payroll', value: '1', icon: Clock, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  { label: 'Completed', value: '11', icon: CheckCircle, color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
  { label: 'Employees Processed', value: '250', icon: Users, color: '#4f6ef7', bg: 'rgba(79,110,247,0.12)' },
  { label: 'Avg Salary', value: '₹42.5K', icon: DollarSign, color: '#7c3aed', bg: 'rgba(124,58,237,0.12)' },
];

export function PayrollStatusCards({ className }: PayrollStatusCardsProps) {
  return (
    <div className={classnames(style.root, className)}>
      {CARDS.map((c) => (
        <div key={c.label} className={style.card}>
          <div className={style.iconBox} style={{ background: c.bg }}><c.icon style={{ color: c.color }} /></div>
          <div className={style.value}>{c.value}</div>
          <div className={style.label}>{c.label}</div>
        </div>
      ))}
    </div>
  );
}
