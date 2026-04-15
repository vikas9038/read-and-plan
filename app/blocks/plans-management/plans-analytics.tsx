import classnames from 'classnames';
import style from './plans-analytics.module.css';

export interface PlansAnalyticsProps {
  className?: string;
}

const ANALYTICS = [
  { label: 'Total Plans', value: '0' },
  { label: 'Active Plans', value: '0' },
  { label: 'Inactive Plans', value: '0' },
  { label: 'Most Used', value: '—' },
  { label: 'Total Companies', value: '0' },
];

export function PlansAnalytics({ className }: PlansAnalyticsProps) {
  return (
    <div className={classnames(style.root, className)}>
      {ANALYTICS.map((a) => (
        <div key={a.label} className={style.card}>
          <div className={style.cardLabel}>{a.label}</div>
          <div className={style.cardValue}>{a.value}</div>
        </div>
      ))}
    </div>
  );
}
