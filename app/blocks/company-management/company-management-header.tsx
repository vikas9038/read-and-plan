import { useState } from 'react';
import { Link } from 'react-router';
import { Plus, Search } from 'lucide-react';
import classnames from 'classnames';
import style from './company-management-header.module.css';

export interface CompanyManagementHeaderProps {
  className?: string;
  onSearch?: (q: string) => void;
  onStatusFilter?: (s: string) => void;
  onPlanFilter?: (p: string) => void;
}

export function CompanyManagementHeader({ className, onSearch, onStatusFilter, onPlanFilter }: CompanyManagementHeaderProps) {
  const [search, setSearch] = useState('');

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    onSearch?.(e.target.value);
  };

  return (
    <div className={classnames(className)}>
      <div className={style.root}>
        <div className={style.left}>
          <h1>Company Management</h1>
          <p>Manage all companies on the platform</p>
        </div>
        <div className={style.actions}>
          <Link to="/super-admin/companies/create" className="btn btn-primary">
            <Plus size={16} /> Create Company
          </Link>
        </div>
      </div>
      <div className={style.filters}>
        <div className={style.searchWrapper}>
          <Search />
          <input
            type="text"
            className={style.searchInput}
            placeholder="Search companies..."
            value={search}
            onChange={handleSearch}
            style={{ paddingLeft: 'calc(var(--space-3) + 20px)' }}
          />
        </div>
        <select className="filter-select" onChange={(e) => onStatusFilter?.(e.target.value)}>
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="suspended">Suspended</option>
          <option value="trial">Trial</option>
        </select>
        <select className="filter-select" onChange={(e) => onPlanFilter?.(e.target.value)}>
          <option value="">All Plans</option>
          <option value="starter">Starter</option>
          <option value="professional">Professional</option>
          <option value="enterprise">Enterprise</option>
        </select>
      </div>
    </div>
  );
}
