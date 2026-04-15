import classnames from 'classnames';
import style from './payment-summary-cards.module.css';

export interface PaymentSummaryCardsProps { className?: string; }

const CARDS = [
  { label: 'Total Payments', value: '0' },
  { label: 'Successful', value: '0' },
  { label: 'Failed', value: '0' },
  { label: 'Pending', value: '0' },
  { label: 'Total Collected', value: '₹0' },
];

export function PaymentSummaryCards({ className }: PaymentSummaryCardsProps) {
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
