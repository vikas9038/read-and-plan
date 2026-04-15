import classnames from 'classnames';
import style from './recent-transactions.module.css';

export interface RecentTransactionsProps { className?: string; }

const TRANSACTIONS = [
  { text: 'December payroll processed - ₹24.8L', time: '2 hours ago', color: '#10b981' },
  { text: 'Invoice INV-2025-012 generated', time: '5 hours ago', color: '#4f6ef7' },
  { text: 'Payment of ₹35,399 received', time: 'Yesterday', color: '#f59e0b' },
];

export function RecentTransactions({ className }: RecentTransactionsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Recent Transactions</h3>
      <div className={style.list}>
        {TRANSACTIONS.map((t, i) => (
          <div key={i} className={style.item}>
            <div className={style.dot} style={{ background: t.color }} />
            <div><div className={style.text}>{t.text}</div><div className={style.time}>{t.time}</div></div>
          </div>
        ))}
      </div>
    </div>
  );
}
