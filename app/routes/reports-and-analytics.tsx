import { ReportsHeader } from '../blocks/reports-and-analytics/reports-header';
import { ReportFilters } from '../blocks/reports-and-analytics/report-filters';
import { ReportDisplay } from '../blocks/reports-and-analytics/report-display';
import styles from './reports-and-analytics.module.css';

export default function ReportsAndAnalytics() {
  return (
    <div className={styles.root}>
      <ReportsHeader />
      <ReportFilters />
      <ReportDisplay />
    </div>
  );
}
