import { Search } from 'lucide-react';
import classnames from 'classnames';
import style from './payments-header.module.css';

export interface PaymentsHeaderProps { className?: string; }

export function PaymentsHeader({ className }: PaymentsHeaderProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.top}>
        <div>
          <h1>Payments Management</h1>
          <p>Track and manage all payment transactions</p>
        </div>
      </div>
      <div className={style.filters}>
        <div className={style.searchWrapper}>
          <Search />
          <input className={style.searchInput} placeholder="Search payments..." />
        </div>
        <select className="filter-select"><option>All Status</option><option>Paid</option><option>Pending</option><option>Failed</option><option>Overdue</option></select>
        <select className="filter-select"><option>All Dates</option><option>This Month</option><option>Last Month</option><option>This Quarter</option></select>
      </div>
    </div>
  );
}
