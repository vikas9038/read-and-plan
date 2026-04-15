import { Link } from 'react-router';
import { Plus, Search } from 'lucide-react';
import classnames from 'classnames';
import style from './accountant-management-header.module.css';

export interface AccountantManagementHeaderProps { className?: string; }

export function AccountantManagementHeader({ className }: AccountantManagementHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}>
        <div className={style.left}><h1>Accountant Management</h1><p>Manage accountant users in your company</p></div>
        <Link to="/company-admin/accountants/create" className="btn btn-primary"><Plus size={16} /> Create Accountant</Link>
      </div>
      <div className={style.filters}>
        <div className={style.searchWrapper}><Search /><input className={style.searchInput} placeholder="Search accountants..." /></div>
        <select className="filter-select"><option>All Status</option><option>Active</option><option>Inactive</option></select>
      </div>
    </div>
  );
}
