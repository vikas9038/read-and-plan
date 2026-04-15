import { PlansManagementHeader } from '../blocks/plans-management/plans-management-header';
import { PlansTable } from '../blocks/plans-management/plans-table';
import { PlansAnalytics } from '../blocks/plans-management/plans-analytics';
import styles from './plans-management.module.css';

export default function PlansManagement() {
  return (
    <div className={styles.root}>
      <PlansManagementHeader />
      <PlansAnalytics />
      <PlansTable />
    </div>
  );
}
