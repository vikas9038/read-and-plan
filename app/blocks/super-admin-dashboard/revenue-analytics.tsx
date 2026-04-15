import classnames from 'classnames';
import style from './revenue-analytics.module.css';

export interface RevenueAnalyticsProps {
  className?: string;
}

const MONTHS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const VALUES = [42, 55, 48, 61, 58, 74, 65, 80, 72, 88, 85, 96];
const MAX = Math.max(...VALUES);

const METRICS = [
  { label: 'Total Revenue', value: '₹42.8L' },
  { label: 'This Month', value: '₹4.2L' },
  { label: 'Pending', value: '₹3.2L' },
  { label: 'Failed', value: '₹0.8L' },
];

export function RevenueAnalytics({ className }: RevenueAnalyticsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h3 className={style.title}>Revenue Analytics</h3>
        <select className="filter-select">
          <option>Last 12 Months</option>
          <option>Last 6 Months</option>
          <option>This Year</option>
        </select>
      </div>
      <div className={style.metrics}>
        {METRICS.map((m) => (
          <div key={m.label} className={style.metric}>
            <div className={style.metricLabel}>{m.label}</div>
            <div className={style.metricValue}>{m.value}</div>
          </div>
        ))}
      </div>
      <div className={style.chart}>
        {VALUES.map((v, i) => (
          <div
            key={i}
            className={style.bar}
            style={{ height: `${(v / MAX) * 100}%` }}
            title={`${MONTHS[i]}: ₹${v}K`}
          />
        ))}
      </div>
      <div className={style.chartLabels}>
        {MONTHS.map((m) => (
          <span key={m} className={style.chartLabel}>{m}</span>
        ))}
      </div>
    </div>
  );
}
