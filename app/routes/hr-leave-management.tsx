import { LeavesHeader } from '../blocks/hr-leave-management/leaves-header';
import { PendingLeaveRequests } from '../blocks/hr-leave-management/pending-leave-requests';
import { LeaveHistory } from '../blocks/hr-leave-management/leave-history';
import styles from './hr-leave-management.module.css';

export default function HrLeaveManagement() {
  return (
    <div className={styles.root}>
      <LeavesHeader />
      <PendingLeaveRequests />
      <LeaveHistory />
    </div>
  );
}
