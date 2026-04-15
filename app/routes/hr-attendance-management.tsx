import { AttendanceHeader } from '../blocks/hr-attendance-management/attendance-header';
import { AttendanceTable } from '../blocks/hr-attendance-management/attendance-table';
import styles from './hr-attendance-management.module.css';

export default function HrAttendanceManagement() {
  return (
    <div className={styles.root}>
      <AttendanceHeader />
      <AttendanceTable />
    </div>
  );
}
