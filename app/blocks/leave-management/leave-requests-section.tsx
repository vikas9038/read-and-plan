import { Check, X } from 'lucide-react';
import classnames from 'classnames';
import style from './leave-requests-section.module.css';

export interface LeaveRequestsSectionProps { className?: string; }

const REQUESTS = [
  { employee: 'Rahul Sharma', type: 'Casual Leave', from: '2026-01-02', to: '2026-01-04', days: 3, reason: 'Personal work', dept: 'Engineering' },
  { employee: 'Priya Patel', type: 'Sick Leave', from: '2026-01-05', to: '2026-01-05', days: 1, reason: 'Not feeling well', dept: 'HR' },
  { employee: 'Amit Kumar', type: 'Annual Leave', from: '2026-01-10', to: '2026-01-12', days: 3, reason: 'Family vacation', dept: 'Finance' },
];

export function LeaveRequestsSection({ className }: LeaveRequestsSectionProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Department</th><th>Type</th><th>From</th><th>To</th><th>Days</th><th>Reason</th><th>Actions</th></tr></thead>
          <tbody>
            {REQUESTS.map((r, i) => (
              <tr key={i}>
                <td>{r.employee}</td><td>{r.dept}</td><td>{r.type}</td><td>{r.from}</td><td>{r.to}</td><td>{r.days}</td>
                <td style={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.reason}</td>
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
