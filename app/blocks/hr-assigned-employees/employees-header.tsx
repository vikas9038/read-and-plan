import { Search } from 'lucide-react';
import classnames from 'classnames';
import style from './employees-header.module.css';

export interface EmployeesHeaderProps { className?: string; }

export function EmployeesHeader({ className }: EmployeesHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}><div className={style.left}><h1>My Employees</h1><p>Employees assigned to your scope</p></div></div>
      <div className={style.filters}>
        <div className={style.searchWrapper}><Search /><input className={style.searchInput} placeholder="Search employees..." /></div>
        <select className="filter-select"><option>All Status</option><option>Active</option><option>On Leave</option></select>
      </div>
    </div>
  );
}
