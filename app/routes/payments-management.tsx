import { PaymentsHeader } from '../blocks/payments-management/payments-header';
import { PaymentSummaryCards } from '../blocks/payments-management/payment-summary-cards';
import { PaymentsTable } from '../blocks/payments-management/payments-table';
import styles from './payments-management.module.css';

export default function PaymentsManagement() {
  return (
    <div className={styles.root}>
      <PaymentsHeader />
      <PaymentSummaryCards />
      <PaymentsTable />
    </div>
  );
}
