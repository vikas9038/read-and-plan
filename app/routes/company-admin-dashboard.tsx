import { DashboardHeader } from '../blocks/company-admin-dashboard/dashboard-header';
import { SummaryCards } from '../blocks/company-admin-dashboard/summary-cards';
import { AttendanceSummary } from '../blocks/company-admin-dashboard/attendance-summary';
import { PayrollStatus } from '../blocks/company-admin-dashboard/payroll-status';
import { PendingLeaves } from '../blocks/company-admin-dashboard/pending-leaves';
import { BillingSummary } from '../blocks/company-admin-dashboard/billing-summary';
import { RecentActivity } from '../blocks/company-admin-dashboard/recent-activity';
import styles from './company-admin-dashboard.module.css';

export default function CompanyAdminDashboard() {
  return (
    <div className={styles.root}>
      <DashboardHeader />
      <SummaryCards />
      <div className={styles.grid}>
        <AttendanceSummary />
        <PayrollStatus />
      </div>
      <div className={styles.gridWide}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          <PendingLeaves />
          <RecentActivity />
        </div>
        <BillingSummary />
      </div>
    </div>
  );
}
