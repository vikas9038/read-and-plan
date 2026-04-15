import { Search } from 'lucide-react';
import classnames from 'classnames';
import style from './payslip-header.module.css';

export interface PayslipHeaderProps { className?: string; }

export function PayslipHeader({ className }: PayslipHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}>
        <div className={style.left}><h1>Payslip Management</h1><p>View and manage generated payslips</p></div>
      </div>
      <div className={style.controls}>
        <div className={style.searchWrapper}><Search /><input className={style.searchInput} placeholder="Search payslips..." /></div>
        <select className="filter-select"><option>December 2025</option><option>November 2025</option><option>October 2025</option></select>
        <select className="filter-select"><option>All Employees</option><option>Engineering</option><option>HR</option></select>
      </div>
    </div>
  );
}
