import { AttendanceHeader } from '../blocks/employee-attendance/attendance-header';
import { AttendanceSummaryCards } from '../blocks/employee-attendance/attendance-summary-cards';
import { AttendanceCalendar } from '../blocks/employee-attendance/attendance-calendar';
import styles from './employee-attendance.module.css';

export default function EmployeeAttendance() {
  return (
    <div className={styles.root}>
      <AttendanceHeader />
      <AttendanceSummaryCards />
      <AttendanceCalendar />
    </div>
  );
}
