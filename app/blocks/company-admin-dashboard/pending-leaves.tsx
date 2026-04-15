import { Check, X } from 'lucide-react';
import classnames from 'classnames';
import style from './pending-leaves.module.css';

export interface PendingLeavesProps { className?: string; }

const LEAVES = [
  { name: 'Rahul Sharma', type: 'Casual Leave', dates: 'Jan 2–4, 2026', dept: 'Engineering' },
  { name: 'Priya Patel', type: 'Sick Leave', dates: 'Jan 5, 2026', dept: 'HR' },
  { name: 'Amit Kumar', type: 'Annual Leave', dates: 'Jan 10–12, 2026', dept: 'Finance' },
];

export function PendingLeaves({ className }: PendingLeavesProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h3 className={style.title}>Pending Leaves</h3>
        <span className="badge badge-warning">{LEAVES.length} pending</span>
      </div>
      <div className={style.list}>
        {LEAVES.map((l) => (
          <div key={l.name} className={style.item}>
            <div className={style.info}>
              <h5>{l.name}</h5>
              <p>{l.type} · {l.dates} · {l.dept}</p>
            </div>
            <div className={style.actions}>
              <button className="btn btn-secondary btn-sm" style={{ color: 'var(--color-success)' }}><Check size={14} /></button>
              <button className="btn btn-secondary btn-sm" style={{ color: 'var(--color-error)' }}><X size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
