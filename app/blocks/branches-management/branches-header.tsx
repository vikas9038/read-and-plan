import { Link } from 'react-router';
import { Plus, Search } from 'lucide-react';
import classnames from 'classnames';
import style from './branches-header.module.css';

export interface BranchesHeaderProps { className?: string; }

export function BranchesHeader({ className }: BranchesHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}>
        <div className={style.left}><h1>Branches</h1><p>Manage company branches</p></div>
        <Link to="/company-admin/branches/create" className="btn btn-primary"><Plus size={16} /> Create Branch</Link>
      </div>
      <div className={style.filters}>
        <div className={style.searchWrapper}><Search /><input className={style.searchInput} placeholder="Search branches..." /></div>
      </div>
    </div>
  );
}
