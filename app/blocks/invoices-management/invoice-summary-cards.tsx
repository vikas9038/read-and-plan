import classnames from 'classnames';
import style from './invoice-summary-cards.module.css';

export interface InvoiceSummaryCardsProps { className?: string; }

const CARDS = [
  { label: 'Total Invoices', value: '1,204' },
  { label: 'Paid', value: '1,089' },
  { label: 'Unpaid', value: '67' },
  { label: 'Overdue', value: '48' },
  { label: 'Total Amount', value: '₹48.3L' },
];

export function InvoiceSummaryCards({ className }: InvoiceSummaryCardsProps) {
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
