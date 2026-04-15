import classnames from 'classnames';
import style from './invoice-summary.module.css';

export interface InvoiceSummaryProps { className?: string; }

const STATS = [
  { label: 'Total Invoices', value: '48' }, { label: 'Paid', value: '32' },
  { label: 'Unpaid', value: '12' }, { label: 'Overdue', value: '4' },
];

export function InvoiceSummary({ className }: InvoiceSummaryProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Invoice Summary</h3>
      <div className={style.grid}>
        {STATS.map((s) => (
          <div key={s.label} className={style.stat}><div className={style.statValue}>{s.value}</div><div className={style.statLabel}>{s.label}</div></div>
        ))}
      </div>
    </div>
  );
}
