import classnames from 'classnames';
import style from './leave-history.module.css';

export interface LeaveHistoryProps { className?: string; }

const HISTORY = [
  { type: 'Casual Leave', from: '2025-12-20', to: '2025-12-22', days: 3, reason: 'Personal work', status: 'approved' },
  { type: 'Sick Leave', from: '2025-11-10', to: '2025-11-10', days: 1, reason: 'Not well', status: 'approved' },
  { type: 'Annual Leave', from: '2025-10-15', to: '2025-10-20', days: 6, reason: 'Vacation', status: 'rejected' },
];

export function LeaveHistory({ className }: LeaveHistoryProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Leave History</h3>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Type</th><th>From</th><th>To</th><th>Days</th><th>Reason</th><th>Status</th></tr></thead>
          <tbody>
            {HISTORY.map((h, i) => (
              <tr key={i}>
                <td>{h.type}</td><td>{h.from}</td><td>{h.to}</td><td>{h.days}</td>
                <td style={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{h.reason}</td>
                <td><span className={`badge ${h.status === 'approved' ? 'badge-success' : 'badge-error'}`}>{h.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
