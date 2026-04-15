import { Building2, Users, CreditCard, DollarSign, FileText, TrendingUp, AlertCircle, Clock } from 'lucide-react';
import classnames from 'classnames';
import style from './summary-cards-section.module.css';

export interface SummaryCardsSectionProps {
  className?: string;
}

const CARDS = [
  { label: 'Total Companies', value: '0', icon: Building2, color: '#4f6ef7', bg: 'rgba(79,110,247,0.12)' },
  { label: 'Active Companies', value: '0', icon: Building2, color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
  { label: 'Suspended', value: '0', icon: AlertCircle, color: '#ef4444', bg: 'rgba(239,68,68,0.12)' },
  { label: 'Total Users', value: '0', icon: Users, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  { label: 'Active Subscriptions', value: '0', icon: CreditCard, color: '#7c3aed', bg: 'rgba(124,58,237,0.12)' },
  { label: 'Trial Companies', value: '0', icon: Clock, color: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
  { label: 'Total Revenue', value: '₹0', icon: DollarSign, color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
  { label: 'Pending Payments', value: '₹0', icon: TrendingUp, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  { label: 'Total Invoices', value: '0', icon: FileText, color: '#4f6ef7', bg: 'rgba(79,110,247,0.12)' },
  { label: 'Total Employees', value: '0', icon: Users, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
];

export function SummaryCardsSection({ className }: SummaryCardsSectionProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.grid}>
        {CARDS.map((card) => (
          <div key={card.label} className={style.card}>
            <div className={style.cardTop}>
              <div className={style.iconBox} style={{ background: card.bg }}>
                <card.icon style={{ color: card.color }} />
              </div>
            </div>
            <div className={style.value}>{card.value}</div>
            <div className={style.label}>{card.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
