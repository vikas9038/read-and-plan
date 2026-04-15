import { PayrollStatusCards } from '../blocks/accountant-dashboard/payroll-status-cards';
import { InvoiceSummary } from '../blocks/accountant-dashboard/invoice-summary';
import { PaymentStatus } from '../blocks/accountant-dashboard/payment-status';
import { FinancialAlerts } from '../blocks/accountant-dashboard/financial-alerts';
import { RecentTransactions } from '../blocks/accountant-dashboard/recent-transactions';
import styles from './accountant-dashboard.module.css';

export default function AccountantDashboard() {
  return (
    <div className={styles.root}>
      <div className={styles.header}><h1>Accountant Dashboard</h1><p>Payroll & financial overview</p></div>
      <PayrollStatusCards />
      <div className={styles.grid}>
        <InvoiceSummary />
        <PaymentStatus />
        <FinancialAlerts />
      </div>
      <div style={{ marginTop: 'var(--space-5)' }}>
        <RecentTransactions />
      </div>
    </div>
  );
}
