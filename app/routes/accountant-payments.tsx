import { PaymentsHeader } from '../blocks/accountant-payments/payments-header';
import { PaymentsTable } from '../blocks/accountant-payments/payments-table';
import styles from './accountant-payments.module.css';

export default function AccountantPayments() {
  return (
    <div className={styles.root}>
      <PaymentsHeader />
      <PaymentsTable />
    </div>
  );
}
