import { SubscriptionsHeader } from '../blocks/subscriptions-management/subscriptions-header';
import { SubscriptionsTable } from '../blocks/subscriptions-management/subscriptions-table';
import styles from './subscriptions-management.module.css';

export default function SubscriptionsManagement() {
  return (
    <div className={styles.root}>
      <SubscriptionsHeader />
      <SubscriptionsTable />
    </div>
  );
}
