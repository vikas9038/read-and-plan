import { EmployeeProfileCard } from '../blocks/employee-dashboard/employee-profile-card';
import { AttendanceSummary } from '../blocks/employee-dashboard/attendance-summary';
import { LeaveBalance } from '../blocks/employee-dashboard/leave-balance';
import { LatestPayslip } from '../blocks/employee-dashboard/latest-payslip';
import { Notifications } from '../blocks/employee-dashboard/notifications';
import styles from './employee-dashboard.module.css';

export default function EmployeeDashboard() {
  return (
    <div className={styles.root}>
      <EmployeeProfileCard />
      <div className={styles.gridThree}>
        <AttendanceSummary />
        <LeaveBalance />
        <LatestPayslip />
      </div>
      <div style={{ marginTop: 'var(--space-5)' }}>
        <Notifications />
      </div>
    </div>
  );
}
