import classnames from 'classnames';
import style from './notifications.module.css';

export interface NotificationsProps { className?: string; }

const NOTIFS = [
  { text: 'Your December payslip is ready', time: '1 hour ago', color: '#10b981' },
  { text: 'Leave request approved by Anita Singh', time: '2 hours ago', color: '#4f6ef7' },
  { text: 'Attendance for Dec 30 marked present', time: 'Yesterday', color: '#f59e0b' },
];

export function Notifications({ className }: NotificationsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Notifications</h3>
      <div className={style.list}>
        {NOTIFS.map((n, i) => (
          <div key={i} className={style.notif}>
            <div className={style.dot} style={{ background: n.color }} />
            <div className={style.content}>
              <div className="text" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)' }}>{n.text}</div>
              <div className="time" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>{n.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
