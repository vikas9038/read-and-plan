import classnames from 'classnames';
import style from './recent-activity.module.css';

export interface RecentActivityProps { className?: string; }

export function RecentActivity({ className }: RecentActivityProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Recent Activity</h3>
      <div className={style.list}>
        <div className={style.emptyState}>No recent activity yet.</div>
      </div>
    </div>
  );
}
