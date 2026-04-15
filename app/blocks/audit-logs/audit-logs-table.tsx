import classnames from 'classnames';
import style from './audit-logs-table.module.css';

export interface AuditLogsTableProps { className?: string; }

export function AuditLogsTable({ className }: AuditLogsTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>User</th>
              <th>Activity</th>
              <th>Affected Entity</th>
              <th>Changes</th>
              <th>IP Address</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={6} className={style.emptyState}>
                No audit log entries yet. All admin actions will be recorded here.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
