import { Link } from 'react-router';
import { Plus, Search } from 'lucide-react';
import classnames from 'classnames';
import style from './hr-management-header.module.css';

export interface HrManagementHeaderProps { className?: string; }

export function HrManagementHeader({ className }: HrManagementHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}>
        <div className={style.left}><h1>HR Management</h1><p>Manage HR users in your company</p></div>
        <Link to="/company-admin/hr/create" className="btn btn-primary"><Plus size={16} /> Create HR User</Link>
      </div>
      <div className={style.filters}>
        <div className={style.searchWrapper}><Search /><input className={style.searchInput} placeholder="Search HR users..." /></div>
        <select className="filter-select"><option>All Status</option><option>Active</option><option>Inactive</option></select>
      </div>
    </div>
  );
}
