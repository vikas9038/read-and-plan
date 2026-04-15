import { useState } from 'react';
import { Link } from 'react-router';
import { Plus, Search } from 'lucide-react';
import classnames from 'classnames';
import style from './plans-management-header.module.css';

export interface PlansManagementHeaderProps {
  className?: string;
  onSearch?: (q: string) => void;
}

export function PlansManagementHeader({ className, onSearch }: PlansManagementHeaderProps) {
  const [search, setSearch] = useState('');
  return (
    <div className={classnames(className)}>
      <div className={style.root}>
        <div className={style.left}>
          <h1>Plans Management</h1>
          <p>Create and manage subscription plans</p>
        </div>
        <Link to="/super-admin/plans/create" className="btn btn-primary">
          <Plus size={16} /> Create Plan
        </Link>
      </div>
      <div className={style.filters}>
        <div className={style.searchWrapper}>
          <Search />
          <input
            type="text"
            className={style.searchInput}
            placeholder="Search plans..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); onSearch?.(e.target.value); }}
          />
        </div>
        <select className="filter-select">
          <option>All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>
    </div>
  );
}
