import { DashboardHeader } from '../blocks/super-admin-dashboard/dashboard-header';
import { SummaryCardsSection } from '../blocks/super-admin-dashboard/summary-cards-section';
import { RevenueAnalytics } from '../blocks/super-admin-dashboard/revenue-analytics';
import { RecentActivityFeed } from '../blocks/super-admin-dashboard/recent-activity-feed';
import { QuickActionsPanel } from '../blocks/super-admin-dashboard/quick-actions-panel';
import styles from './super-admin-dashboard.module.css';

export default function SuperAdminDashboard() {
  return (
    <div className={styles.root}>
      <DashboardHeader />
      <SummaryCardsSection />
      <div className={styles.twoCol}>
        <div>
          <RevenueAnalytics />
          <RecentActivityFeed />
        </div>
        <QuickActionsPanel />
      </div>
    </div>
  );
}
