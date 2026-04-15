import { Check, X } from 'lucide-react';
import classnames from 'classnames';
import style from './leave-requests-section.module.css';
import { useLeaveRequests } from '../../hooks/use-leaves';
import { useAuth } from '../../hooks/use-auth';

export interface LeaveRequestsSectionProps { className?: string; }

export function LeaveRequestsSection({ className }: LeaveRequestsSectionProps) {
  const { user } = useAuth();
  const { pending, updateStatus } = useLeaveRequests(user?.companyId);

  if (pending.length === 0) {
    return (
      <div className={classnames(style.root, className)}>
        <div className={style.empty}>No pending leave requests.</div>
      </div>
    );
  }

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Department</th><th>Type</th><th>From</th><th>To</th><th>Days</th><th>Reason</th><th>Actions</th></tr></thead>
          <tbody>
            {pending.map((r) => (
              <tr key={r.id}>
                <td>{r.employeeName}</td><td>{r.department}</td><td>{r.type}</td>
                <td>{r.from}</td><td>{r.to}</td><td>{r.days}</td>
                <td className={style.reason}>{r.reason}</td>
                <td><div className={style.actions}>
                  <button className={classnames(style.actionBtn, style.approveBtn)} onClick={() => updateStatus(r.id, 'approved')}><Check size={12} /> Approve</button>
                  <button className={classnames(style.actionBtn, style.rejectBtn)} onClick={() => updateStatus(r.id, 'rejected')}><X size={12} /> Reject</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
