import classnames from 'classnames';
import style from './attendance-summary.module.css';

export interface AttendanceSummaryProps { className?: string; }

export function AttendanceSummary({ className }: AttendanceSummaryProps) {
  const STATS = [
    { label: 'Present', value: '0' },
    { label: 'Absent', value: '0' },
    { label: 'On Leave', value: '0' },
    { label: 'Half Day', value: '0' },
  ];
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Today’s Attendance</h3>
      <div className={style.grid}>
        {STATS.map((s) => (
          <div key={s.label} className={style.stat}>
            <div className={style.statValue}>{s.value}</div>
            <div className={style.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
