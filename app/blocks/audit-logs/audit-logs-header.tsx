import { Search } from 'lucide-react';
import classnames from 'classnames';
import style from './audit-logs-header.module.css';

export interface AuditLogsHeaderProps { className?: string; }

export function AuditLogsHeader({ className }: AuditLogsHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}><div className={style.left}><h1>Audit Logs</h1><p>Track all system activities and changes</p></div></div>
      <div className={style.filters}>
        <div className={style.searchWrapper}><Search /><input className={style.searchInput} placeholder="Search logs..." /></div>
        <select className="filter-select"><option>All Activities</option><option>Company Created</option><option>User Changed</option><option>Payment</option><option>Login</option></select>
        <select className="filter-select"><option>All Dates</option><option>Today</option><option>This Week</option><option>This Month</option></select>
        <select className="filter-select"><option>All Users</option><option>Super Admin</option></select>
      </div>
    </div>
  );
}
