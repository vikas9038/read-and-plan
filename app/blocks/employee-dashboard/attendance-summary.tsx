import { Link } from 'react-router';
import classnames from 'classnames';
import style from './attendance-summary.module.css';

export interface AttendanceSummaryProps { className?: string; }

const STATS = [
  { label: 'Present', value: '20' }, { label: 'Absent', value: '2' },
  { label: 'On Leave', value: '1' }, { label: 'Half Days', value: '0' },
];

export function AttendanceSummary({ className }: AttendanceSummaryProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
        <h3 className={style.title} style={{ margin: 0 }}>Attendance (Dec)</h3>
        <Link to="/employee/attendance" className="btn btn-secondary btn-sm">View All</Link>
      </div>
      <div className={style.grid}>
        {STATS.map((s) => (
          <div key={s.label} className={style.stat}><div className={style.statValue}>{s.value}</div><div className={style.statLabel}>{s.label}</div></div>
        ))}
      </div>
    </div>
  );
}
