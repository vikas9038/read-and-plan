import classnames from 'classnames';
import style from './recent-activity.module.css';

export interface RecentActivityProps { className?: string; }

const ACTIVITIES = [
  { text: 'New employee Rahul Sharma added to Engineering', time: '1 hour ago', color: '#4f6ef7' },
  { text: 'Leave request from Priya Patel approved', time: '2 hours ago', color: '#10b981' },
  { text: 'December payroll processed for 250 employees', time: '3 hours ago', color: '#f59e0b' },
  { text: 'New HR user Anita Singh created', time: '5 hours ago', color: '#7c3aed' },
  { text: 'Attendance for week of Dec 23 imported', time: '1 day ago', color: '#3b82f6' },
];

export function RecentActivity({ className }: RecentActivityProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Recent Activity</h3>
      <div className={style.list}>
        {ACTIVITIES.map((a, i) => (
          <div key={i} className={style.item}>
            <div className={style.dot} style={{ background: a.color }} />
            <div className={style.content}>
              <div className={style.text}>{a.text}</div>
              <div className={style.time}>{a.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
