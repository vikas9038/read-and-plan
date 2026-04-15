import { Link } from 'react-router';
import { Plus, Search } from 'lucide-react';
import classnames from 'classnames';
import style from './employee-management-header.module.css';

export interface EmployeeManagementHeaderProps { className?: string; }

export function EmployeeManagementHeader({ className }: EmployeeManagementHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}>
        <div className={style.left}><h1>Employee Management</h1><p>Manage all employees in your company</p></div>
        <Link to="/company-admin/employees/create" className="btn btn-primary"><Plus size={16} /> Create Employee</Link>
      </div>
      <div className={style.filters}>
        <div className={style.searchWrapper}><Search /><input className={style.searchInput} placeholder="Search employees..." /></div>
        <select className="filter-select"><option>All Status</option><option>Active</option><option>Inactive</option></select>
        <select className="filter-select"><option>All Departments</option><option>Engineering</option><option>HR</option><option>Finance</option><option>Marketing</option></select>
        <select className="filter-select"><option>All Types</option><option>Permanent</option><option>Contract</option></select>
      </div>
    </div>
  );
}
