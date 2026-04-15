import classnames from 'classnames';
import style from './revenue-analytics.module.css';

export interface RevenueAnalyticsProps {
  className?: string;
}

const METRICS = [
  { label: 'Total Revenue', value: '₹0' },
  { label: 'This Month', value: '₹0' },
  { label: 'Pending', value: '₹0' },
  { label: 'Failed', value: '₹0' },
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
      <div className={style.emptyChart}>
        <p>No revenue data yet. Add companies and subscriptions to see analytics.</p>
      </div>
    </div>
  );
}
