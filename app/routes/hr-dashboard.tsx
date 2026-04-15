import { HrSummaryCards } from '../blocks/hr-dashboard/hr-summary-cards';
import { BranchTeamInformation } from '../blocks/hr-dashboard/branch-team-information';
import { PendingLeaveApprovals } from '../blocks/hr-dashboard/pending-leave-approvals';
import { AttendanceSummary } from '../blocks/hr-dashboard/attendance-summary';
import { RecentEmployeeActivity } from '../blocks/hr-dashboard/recent-employee-activity';
import styles from './hr-dashboard.module.css';

export default function HrDashboard() {
  return (
    <div className={styles.root}>
      <div className={styles.header}><h1>HR Dashboard</h1><p>Manage your assigned employees</p></div>
      <HrSummaryCards />
      <BranchTeamInformation />
      <div className={styles.grid}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          <PendingLeaveApprovals />
          <AttendanceSummary />
        </div>
        <RecentEmployeeActivity />
      </div>
    </div>
  );
}
