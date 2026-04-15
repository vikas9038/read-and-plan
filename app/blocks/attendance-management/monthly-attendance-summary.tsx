import classnames from 'classnames';
import style from './monthly-attendance-summary.module.css';

export interface MonthlyAttendanceSummaryProps { className?: string; }

const STATS = [
  { label: 'Working Days', value: '23' }, { label: 'Present Days', value: '20' },
  { label: 'Absent Days', value: '2' }, { label: 'Half Days', value: '1' },
  { label: 'Leaves', value: '8' }, { label: 'Holidays', value: '2' }, { label: 'Week-offs', value: '8' },
];

export function MonthlyAttendanceSummary({ className }: MonthlyAttendanceSummaryProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Monthly Summary – December 2025</h3>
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
