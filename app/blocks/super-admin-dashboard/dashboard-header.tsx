import { Link } from 'react-router';
import { Plus, BarChart2 } from 'lucide-react';
import classnames from 'classnames';
import style from './dashboard-header.module.css';

export interface DashboardHeaderProps {
  className?: string;
}

export function DashboardHeader({ className }: DashboardHeaderProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.left}>
        <h1>Super Admin Dashboard</h1>
        <p>Platform-wide overview and management</p>
      </div>
      <div className={style.actions}>
        <Link to="/super-admin/companies/create" className="btn btn-primary">
          <Plus size={16} /> New Company
        </Link>
        <Link to="/super-admin/plans/create" className="btn btn-secondary">
          <BarChart2 size={16} /> Create Plan
        </Link>
      </div>
    </div>
  );
}
