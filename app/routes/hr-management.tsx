import { HrManagementHeader } from '../blocks/hr-management/hr-management-header';
import { HrUsersTable } from '../blocks/hr-management/hr-users-table';
import styles from './hr-management.module.css';

export default function HrManagement() {
  return (
    <div className={styles.root}>
      <HrManagementHeader />
      <HrUsersTable />
    </div>
  );
}
