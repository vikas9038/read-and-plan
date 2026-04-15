import classnames from 'classnames';
import style from './attendance-summary-cards.module.css';

export interface AttendanceSummaryCardsProps { className?: string; }

const CARDS = [
  { label: 'Working Days', value: '23' }, { label: 'Present', value: '20' },
  { label: 'Absent', value: '2' }, { label: 'Half Days', value: '0' },
  { label: 'On Leave', value: '1' }, { label: 'Holidays', value: '2' }, { label: 'Week-offs', value: '8' },
];

export function AttendanceSummaryCards({ className }: AttendanceSummaryCardsProps) {
  return (
    <div className={classnames(style.root, className)}>
      {CARDS.map((c) => (
        <div key={c.label} className={style.card}>
          <div className={style.value}>{c.value}</div>
          <div className={style.label}>{c.label}</div>
        </div>
      ))}
    </div>
  );
}
