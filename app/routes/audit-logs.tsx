import { AuditLogsHeader } from '../blocks/audit-logs/audit-logs-header';
import { AuditLogsTable } from '../blocks/audit-logs/audit-logs-table';
import styles from './audit-logs.module.css';

export default function AuditLogs() {
  return (
    <div className={styles.root}>
      <AuditLogsHeader />
      <AuditLogsTable />
    </div>
  );
}
