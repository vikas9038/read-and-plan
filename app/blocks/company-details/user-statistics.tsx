import classnames from 'classnames';
import style from './user-statistics.module.css';

export interface UserStatisticsProps {
  className?: string;
  companyId?: string;
}

const STATS = [
  { label: 'HR Users', value: '5' },
  { label: 'Accountants', value: '2' },
  { label: 'Employees', value: '250' },
  { label: 'Active Users', value: '257' },
];

export function UserStatistics({ className, companyId }: UserStatisticsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>User Statistics</h3>
      <div className={style.grid}>
        {STATS.map((s) => (
          <div key={s.label} className={style.statCard}>
            <div className={style.statValue}>{s.value}</div>
            <div className={style.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
