import classnames from 'classnames';
import style from './plans-analytics.module.css';

export interface PlansAnalyticsProps {
  className?: string;
}

const ANALYTICS = [
  { label: 'Total Plans', value: '4' },
  { label: 'Active Plans', value: '3' },
  { label: 'Inactive Plans', value: '1' },
  { label: 'Most Used', value: 'Professional' },
  { label: 'Total Companies', value: '104' },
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
