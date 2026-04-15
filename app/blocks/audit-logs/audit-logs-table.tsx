import classnames from 'classnames';
import style from './audit-logs-table.module.css';

export interface AuditLogsTableProps { className?: string; }

const LOGS = [
  { time: '2025-12-31 10:15', user: 'Alex Thompson', activity: 'Company Created', entity: 'TechCorp Pvt Ltd', changes: 'New company onboarded', ip: '192.168.1.1' },
  { time: '2025-12-31 09:30', user: 'Alex Thompson', activity: 'Plan Updated', entity: 'Enterprise Plan', changes: 'Price changed from ₹24,999 to ₹29,999', ip: '192.168.1.1' },
  { time: '2025-12-30 16:45', user: 'John Smith', activity: 'Employee Created', entity: 'Rahul Sharma', changes: 'New employee EMP001', ip: '10.0.0.5' },
  { time: '2025-12-30 14:20', user: 'Priya Admin', activity: 'Payroll Processed', entity: 'December 2025', changes: 'Payroll for 50 employees processed', ip: '10.0.0.8' },
  { time: '2025-12-29 11:00', user: 'Alex Thompson', activity: 'Settings Changed', entity: 'Platform Settings', changes: 'Razorpay API key updated', ip: '192.168.1.1' },
];

export function AuditLogsTable({ className }: AuditLogsTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr><th>Timestamp</th><th>User</th><th>Activity</th><th>Affected Entity</th><th>Changes</th><th>IP Address</th></tr>
          </thead>
          <tbody>
            {LOGS.map((l, i) => (
              <tr key={i}>
                <td>{l.time}</td><td>{l.user}</td><td>{l.activity}</td><td>{l.entity}</td>
                <td style={{ maxWidth: 240, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.changes}</td>
                <td>{l.ip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
