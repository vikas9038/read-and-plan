import classnames from 'classnames';
import style from './leave-balance.module.css';

export interface LeaveBalanceProps { className?: string; }

const BALANCES = [
  { type: 'Casual Leave', balance: '8', total: '12' },
  { type: 'Sick Leave', balance: '10', total: '12' },
  { type: 'Annual Leave', balance: '12', total: '15' },
  { type: 'Unpaid Leave', balance: '∞', total: 'Unlimited' },
];

export function LeaveBalance({ className }: LeaveBalanceProps) {
  return (
    <div className={classnames(style.root, className)}>
      {BALANCES.map((b) => (
        <div key={b.type} className={style.card}>
          <div className={style.type}>{b.type}</div>
          <div className={style.balance}>{b.balance}</div>
          <div className={style.total}>of {b.total} days</div>
        </div>
      ))}
    </div>
  );
}
