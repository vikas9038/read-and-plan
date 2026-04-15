import classnames from 'classnames';
import style from './employee-activity.module.css';

export interface EmployeeActivityProps { className?: string; }

const ACTIVITIES = [
  { text: 'Attendance marked as present', time: 'Today, 9:02 AM', color: '#10b981' },
  { text: 'Leave request approved by Anita Singh', time: 'Yesterday', color: '#4f6ef7' },
  { text: 'December payslip generated', time: '1 week ago', color: '#f59e0b' },
  { text: 'Profile updated', time: '2 weeks ago', color: '#7c3aed' },
];

export function EmployeeActivity({ className }: EmployeeActivityProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Activity</h3>
      <div className={style.list}>
        {ACTIVITIES.map((a, i) => (
          <div key={i} className={style.item}>
            <div className={style.dot} style={{ background: a.color }} />
            <div className={style.content}><div className={style.text}>{a.text}</div><div className={style.time}>{a.time}</div></div>
          </div>
        ))}
      </div>
    </div>
  );
}
