import { Link } from 'react-router';
import { Plus, Search } from 'lucide-react';
import classnames from 'classnames';
import style from './departments-header.module.css';

export interface DepartmentsHeaderProps { className?: string; }

export function DepartmentsHeader({ className }: DepartmentsHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}>
        <div className={style.left}><h1>Departments</h1><p>Manage company departments</p></div>
        <Link to="/company-admin/departments/create" className="btn btn-primary"><Plus size={16} /> Create Department</Link>
      </div>
      <div className={style.filters}>
        <div className={style.searchWrapper}><Search /><input className={style.searchInput} placeholder="Search departments..." /></div>
      </div>
    </div>
  );
}
