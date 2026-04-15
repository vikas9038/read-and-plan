import { AccountantManagementHeader } from '../blocks/accountant-management/accountant-management-header';
import { AccountantsTable } from '../blocks/accountant-management/accountants-table';
import styles from './accountant-management.module.css';

export default function AccountantManagement() {
  return (
    <div className={styles.root}>
      <AccountantManagementHeader />
      <AccountantsTable />
    </div>
  );
}
