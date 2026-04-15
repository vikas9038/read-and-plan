import classnames from 'classnames';
import style from './payment-status.module.css';

export interface PaymentStatusProps { className?: string; }

const STATS = [
  { label: 'Successful', value: '38' }, { label: 'Failed', value: '4' },
  { label: 'Pending', value: '6' }, { label: 'Total', value: '₹48.3L' },
];

export function PaymentStatus({ className }: PaymentStatusProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Payment Status</h3>
      <div className={style.grid}>
        {STATS.map((s) => (
          <div key={s.label} className={style.stat}><div className={style.statValue}>{s.value}</div><div className={style.statLabel}>{s.label}</div></div>
        ))}
      </div>
    </div>
  );
}
