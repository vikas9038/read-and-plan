import { Link } from 'react-router';
import classnames from 'classnames';
import style from './leave-balance.module.css';

export interface LeaveBalanceProps { className?: string; }

const BALANCES = [
  { type: 'Casual Leave', balance: '8' },
  { type: 'Sick Leave', balance: '10' },
  { type: 'Annual Leave', balance: '12' },
];

export function LeaveBalance({ className }: LeaveBalanceProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h3 className={style.title}>Leave Balance</h3>
        <Link to="/employee/leaves" className="btn btn-primary btn-sm">Apply Leave</Link>
      </div>
      <div className={style.list}>
        {BALANCES.map((b) => (
          <div key={b.type} className={style.item}>
            <span className={style.leaveType}>{b.type}</span>
            <span className={style.balance}>{b.balance} days</span>
          </div>
        ))}
      </div>
    </div>
  );
}
