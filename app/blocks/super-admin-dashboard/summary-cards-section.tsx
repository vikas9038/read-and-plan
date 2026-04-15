import { Building2, Users, CreditCard, DollarSign, FileText, TrendingUp, AlertCircle, Clock } from 'lucide-react';
import classnames from 'classnames';
import style from './summary-cards-section.module.css';

export interface SummaryCardsSectionProps {
  className?: string;
}

const CARDS = [
  { label: 'Total Companies', value: '124', icon: Building2, color: '#4f6ef7', bg: 'rgba(79,110,247,0.12)', trend: '+12%', up: true },
  { label: 'Active Companies', value: '98', icon: Building2, color: '#10b981', bg: 'rgba(16,185,129,0.12)', trend: '+8%', up: true },
  { label: 'Suspended', value: '7', icon: AlertCircle, color: '#ef4444', bg: 'rgba(239,68,68,0.12)', trend: '-2%', up: false },
  { label: 'Total Users', value: '2,841', icon: Users, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', trend: '+15%', up: true },
  { label: 'Active Subscriptions', value: '91', icon: CreditCard, color: '#7c3aed', bg: 'rgba(124,58,237,0.12)', trend: '+6%', up: true },
  { label: 'Trial Companies', value: '19', icon: Clock, color: '#3b82f6', bg: 'rgba(59,130,246,0.12)', trend: '+3', up: true },
  { label: 'Total Revenue', value: '₹42.8L', icon: DollarSign, color: '#10b981', bg: 'rgba(16,185,129,0.12)', trend: '+22%', up: true },
  { label: 'Pending Payments', value: '₹3.2L', icon: TrendingUp, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', trend: '-5%', up: false },
  { label: 'Total Invoices', value: '1,204', icon: FileText, color: '#4f6ef7', bg: 'rgba(79,110,247,0.12)', trend: '+18%', up: true },
  { label: 'Total Employees', value: '18,500', icon: Users, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', trend: '+9%', up: true },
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
              <span className={classnames(style.trend, card.up ? style.trendUp : style.trendDown)}>
                {card.trend}
              </span>
            </div>
            <div className={style.value}>{card.value}</div>
            <div className={style.label}>{card.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
