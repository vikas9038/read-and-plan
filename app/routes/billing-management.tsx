import { BillingHeader } from '../blocks/billing-management/billing-header';
import { CurrentSubscription } from '../blocks/billing-management/current-subscription';
import { InvoicesSection } from '../blocks/billing-management/invoices-section';
import { PaymentsSection } from '../blocks/billing-management/payments-section';
import styles from './billing-management.module.css';

export default function BillingManagement() {
  return (
    <div className={styles.root}>
      <BillingHeader />
      <CurrentSubscription />
      <InvoicesSection />
      <PaymentsSection />
    </div>
  );
}
