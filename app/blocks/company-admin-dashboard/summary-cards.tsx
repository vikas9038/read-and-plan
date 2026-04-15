import { Users, UserCheck, Calculator, Layers, MapPin, Users2, Clock } from 'lucide-react';
import classnames from 'classnames';
import style from './summary-cards.module.css';

export interface SummaryCardsProps { className?: string; }

const CARDS = [
  { label: 'Total Employees', value: '250', icon: Users, color: '#4f6ef7', bg: 'rgba(79,110,247,0.12)' },
  { label: 'HR Users', value: '5', icon: UserCheck, color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
  { label: 'Accountants', value: '2', icon: Calculator, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  { label: 'Departments', value: '8', icon: Layers, color: '#7c3aed', bg: 'rgba(124,58,237,0.12)' },
  { label: 'Branches', value: '3', icon: MapPin, color: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
  { label: 'Teams', value: '12', icon: Users2, color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
  { label: 'Pending Approvals', value: '7', icon: Clock, color: '#ef4444', bg: 'rgba(239,68,68,0.12)' },
];

export function SummaryCards({ className }: SummaryCardsProps) {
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
