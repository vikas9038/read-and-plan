import { ReportsHeader } from '../blocks/accountant-reports/reports-header';
import { ReportFilters } from '../blocks/accountant-reports/report-filters';
import { ReportDisplay } from '../blocks/accountant-reports/report-display';
import styles from './accountant-reports.module.css';

export default function AccountantReports() {
  return (
    <div className={styles.root}>
      <ReportsHeader />
      <ReportFilters />
      <ReportDisplay />
    </div>
  );
}
