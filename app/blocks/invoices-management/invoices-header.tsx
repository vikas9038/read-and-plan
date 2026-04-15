import { Search } from 'lucide-react';
import classnames from 'classnames';
import style from './invoices-header.module.css';

export interface InvoicesHeaderProps { className?: string; }

export function InvoicesHeader({ className }: InvoicesHeaderProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.top}>
        <div><h1>Invoices Management</h1><p>Track and manage all invoices</p></div>
      </div>
      <div className={style.filters}>
        <div className={style.searchWrapper}><Search /><input className={style.searchInput} placeholder="Search invoices..." /></div>
        <select className="filter-select"><option>All Status</option><option>Draft</option><option>Unpaid</option><option>Paid</option><option>Overdue</option><option>Cancelled</option></select>
        <select className="filter-select"><option>All Dates</option><option>This Month</option><option>Last Month</option></select>
      </div>
    </div>
  );
}
