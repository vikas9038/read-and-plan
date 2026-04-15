import { Check, X } from 'lucide-react';
import classnames from 'classnames';
import style from './pending-leave-requests.module.css';

export interface PendingLeaveRequestsProps { className?: string; }

const REQUESTS = [
  { employee: 'Vivek Singh', type: 'Casual Leave', from: '2026-01-03', to: '2026-01-04', days: 2, reason: 'Personal' },
  { employee: 'Ritu Sharma', type: 'Sick Leave', from: '2026-01-06', to: '2026-01-06', days: 1, reason: 'Unwell' },
];

export function PendingLeaveRequests({ className }: PendingLeaveRequestsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Type</th><th>From</th><th>To</th><th>Days</th><th>Reason</th><th>Actions</th></tr></thead>
          <tbody>
            {REQUESTS.map((r, i) => (
              <tr key={i}>
                <td>{r.employee}</td><td>{r.type}</td><td>{r.from}</td><td>{r.to}</td><td>{r.days}</td><td>{r.reason}</td>
                <td><div className={style.actions}>
                  <button className={classnames(style.actionBtn, style.approveBtn)}><Check size={12} /> Approve</button>
                  <button className={classnames(style.actionBtn, style.rejectBtn)}><X size={12} /> Reject</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
