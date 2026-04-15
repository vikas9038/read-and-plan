import classnames from 'classnames';
import style from './leave-history-section.module.css';

export interface LeaveHistorySectionProps { className?: string; }

const HISTORY = [
  { employee: 'Rahul Sharma', type: 'Casual Leave', from: '2025-12-20', to: '2025-12-22', days: 3, status: 'approved' },
  { employee: 'Priya Patel', type: 'Sick Leave', from: '2025-12-10', to: '2025-12-10', days: 1, status: 'approved' },
  { employee: 'Amit Kumar', type: 'Annual Leave', from: '2025-11-25', to: '2025-11-30', days: 6, status: 'rejected' },
];

export function LeaveHistorySection({ className }: LeaveHistorySectionProps) {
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
