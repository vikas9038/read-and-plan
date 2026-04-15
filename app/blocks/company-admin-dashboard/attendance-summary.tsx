import classnames from 'classnames';
import style from './attendance-summary.module.css';

export interface AttendanceSummaryProps { className?: string; }

const STATS = [
  { label: 'Present', value: '218' },
  { label: 'Absent', value: '12' },
  { label: 'On Leave', value: '15' },
  { label: 'Half Day', value: '5' },
];

export function AttendanceSummary({ className }: AttendanceSummaryProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Attendance Summary</h3>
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
