import { AttendanceHeader } from '../blocks/attendance-management/attendance-header';
import { AttendanceTable } from '../blocks/attendance-management/attendance-table';
import { MonthlyAttendanceSummary } from '../blocks/attendance-management/monthly-attendance-summary';
import styles from './attendance-management.module.css';

export default function AttendanceManagement() {
  return (
    <div className={styles.root}>
      <AttendanceHeader />
      <AttendanceTable />
      <MonthlyAttendanceSummary />
    </div>
  );
}
