import { Users, Clock, CheckCircle, XCircle, CalendarOff } from 'lucide-react';
import classnames from 'classnames';
import style from './hr-summary-cards.module.css';

export interface HrSummaryCardsProps { className?: string; }

const CARDS = [
  { label: 'Assigned Employees', value: '45', icon: Users, color: '#4f6ef7', bg: 'rgba(79,110,247,0.12)' },
  { label: 'Pending Approvals', value: '3', icon: Clock, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  { label: 'Present Today', value: '38', icon: CheckCircle, color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
  { label: 'Absent Today', value: '4', icon: XCircle, color: '#ef4444', bg: 'rgba(239,68,68,0.12)' },
  { label: 'On Leave Today', value: '3', icon: CalendarOff, color: '#7c3aed', bg: 'rgba(124,58,237,0.12)' },
];

export function HrSummaryCards({ className }: HrSummaryCardsProps) {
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
