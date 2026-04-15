import classnames from 'classnames';
import style from './dashboard-header.module.css';

export interface DashboardHeaderProps { className?: string; }

export function DashboardHeader({ className }: DashboardHeaderProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.left}>
        <h1>Company Dashboard</h1>
        <p>Welcome back, John Smith</p>
        <div className={style.company}>
          <span className={style.companyBadge}>TechCorp Pvt Ltd</span>
          <span className="badge badge-success">Active</span>
        </div>
      </div>
    </div>
  );
}
