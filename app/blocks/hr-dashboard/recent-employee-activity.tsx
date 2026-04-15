import classnames from 'classnames';
import style from './recent-employee-activity.module.css';

export interface RecentEmployeeActivityProps { className?: string; }

const ACTIVITIES = [
  { text: 'Vivek Singh checked in', time: '9:02 AM', color: '#10b981' },
  { text: 'Ritu Sharma\'s leave approved', time: '8:45 AM', color: '#4f6ef7' },
  { text: 'Deepak Nair submitted leave request', time: 'Yesterday', color: '#f59e0b' },
];

export function RecentEmployeeActivity({ className }: RecentEmployeeActivityProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Recent Activity</h3>
      <div className={style.list}>
        {ACTIVITIES.map((a, i) => (
          <div key={i} className={style.item}>
            <div className={style.dot} style={{ background: a.color }} />
            <div className={style.content}><div className="text">{a.text}</div><div className="time">{a.time}</div></div>
          </div>
        ))}
      </div>
    </div>
  );
}
