import { Search } from 'lucide-react';
import classnames from 'classnames';
import style from './payments-header.module.css';

export interface PaymentsHeaderProps { className?: string; }

export function PaymentsHeader({ className }: PaymentsHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}><div className={style.left}><h1>Payments</h1><p>Track payment history and transactions</p></div></div>
      <div className={style.controls}>
        <div className={style.searchWrapper}><Search /><input className={style.searchInput} placeholder="Search payments..." /></div>
        <select className="filter-select"><option>All Status</option><option>Paid</option><option>Pending</option><option>Failed</option></select>
        <select className="filter-select"><option>All Dates</option><option>This Month</option><option>Last Month</option></select>
      </div>
    </div>
  );
}
