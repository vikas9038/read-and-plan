import classnames from 'classnames';
import style from './pending-leaves.module.css';

export interface PendingLeavesProps { className?: string; }

export function PendingLeaves({ className }: PendingLeavesProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h3 className={style.title}>Pending Leaves</h3>
        <span className="badge badge-neutral">0 pending</span>
      </div>
      <div className={style.list}>
        <div className={style.emptyState}>No pending leave requests.</div>
      </div>
    </div>
  );
}
