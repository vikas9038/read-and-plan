import classnames from 'classnames';
import style from './leave-history-section.module.css';
import { useLeaveRequests } from '../../hooks/use-leaves';
import { useAuth } from '../../hooks/use-auth';

export interface LeaveHistorySectionProps { className?: string; }

export function LeaveHistorySection({ className }: LeaveHistorySectionProps) {
  const { user } = useAuth();
  const { history } = useLeaveRequests(user?.companyId);

  if (history.length === 0) {
    return (
      <div className={classnames(style.root, className)}>
        <div className={style.empty}>No leave history yet.</div>
      </div>
    );
  }

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Type</th><th>From</th><th>To</th><th>Days</th><th>Status</th></tr></thead>
          <tbody>
            {history.map((h) => (
              <tr key={h.id}>
                <td>{h.employeeName}</td><td>{h.type}</td><td>{h.from}</td><td>{h.to}</td><td>{h.days}</td>
                <td><span className={`badge ${h.status === 'approved' ? 'badge-success' : 'badge-error'}`}>{h.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
