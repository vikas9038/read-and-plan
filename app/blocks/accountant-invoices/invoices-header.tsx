import { Search } from 'lucide-react';
import classnames from 'classnames';
import style from './invoices-header.module.css';

export interface InvoicesHeaderProps { className?: string; }

export function InvoicesHeader({ className }: InvoicesHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}><div className={style.left}><h1>Invoices</h1><p>View and manage invoices</p></div></div>
      <div className={style.controls}>
        <div className={style.searchWrapper}><Search /><input className={style.searchInput} placeholder="Search invoices..." /></div>
        <select className="filter-select"><option>All Status</option><option>Paid</option><option>Unpaid</option><option>Overdue</option></select>
        <select className="filter-select"><option>All Dates</option><option>This Month</option><option>Last Month</option></select>
      </div>
    </div>
  );
}
