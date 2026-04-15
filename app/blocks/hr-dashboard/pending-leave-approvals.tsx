import { Check, X } from 'lucide-react';
import classnames from 'classnames';
import style from './pending-leave-approvals.module.css';

export interface PendingLeaveApprovalsProps { className?: string; }

const LEAVES = [
  { name: 'Vivek Singh', type: 'Casual Leave', dates: 'Jan 3–4' },
  { name: 'Ritu Sharma', type: 'Sick Leave', dates: 'Jan 6' },
  { name: 'Deepak Nair', type: 'Annual Leave', dates: 'Jan 10–15' },
];

export function PendingLeaveApprovals({ className }: PendingLeaveApprovalsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}><h3 className={style.title}>Pending Leaves</h3><span className="badge badge-warning">{LEAVES.length}</span></div>
      <div className={style.list}>
        {LEAVES.map((l) => (
          <div key={l.name} className={style.item}>
            <div className={style.info}><h5>{l.name}</h5><p>{l.type} · {l.dates}</p></div>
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
