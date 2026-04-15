import classnames from 'classnames';
import style from './leave-history.module.css';

export interface LeaveHistoryProps { className?: string; }

const HISTORY = [
  { employee: 'Deepak Nair', type: 'Annual Leave', from: '2025-12-20', to: '2025-12-25', days: 6, status: 'approved' },
  { employee: 'Vivek Singh', type: 'Sick Leave', from: '2025-12-10', to: '2025-12-10', days: 1, status: 'approved' },
];

export function LeaveHistory({ className }: LeaveHistoryProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Type</th><th>From</th><th>To</th><th>Days</th><th>Status</th></tr></thead>
          <tbody>
            {HISTORY.map((h, i) => (
              <tr key={i}>
                <td>{h.employee}</td><td>{h.type}</td><td>{h.from}</td><td>{h.to}</td><td>{h.days}</td>
                <td><span className={`badge ${h.status === 'approved' ? 'badge-success' : 'badge-error'}`}>{h.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
