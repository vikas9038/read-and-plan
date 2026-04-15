import { LeavesHeader } from '../blocks/leave-management/leaves-header';
import { LeaveTypesSection } from '../blocks/leave-management/leave-types-section';
import { LeaveRequestsSection } from '../blocks/leave-management/leave-requests-section';
import { LeaveHistorySection } from '../blocks/leave-management/leave-history-section';
import styles from './leave-management.module.css';

export default function LeaveManagement() {
  return (
    <div className={styles.root}>
      <LeavesHeader />
      <LeaveTypesSection />
      <LeaveRequestsSection />
      <LeaveHistorySection />
    </div>
  );
}
