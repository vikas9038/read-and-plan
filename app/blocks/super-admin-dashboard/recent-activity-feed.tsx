import classnames from 'classnames';
import style from './recent-activity-feed.module.css';

export interface RecentActivityFeedProps {
  className?: string;
}

export function RecentActivityFeed({ className }: RecentActivityFeedProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Recent Activity</h3>
      <div className={style.empty}>
        <p>No recent activity. Actions on companies, plans, and payments will appear here.</p>
      </div>
    </div>
  );
}
