import { BranchesHeader } from '../blocks/branches-management/branches-header';
import { BranchesTable } from '../blocks/branches-management/branches-table';
import styles from './branches-management.module.css';

export default function BranchesManagement() {
  return (
    <div className={styles.root}>
      <BranchesHeader />
      <BranchesTable />
    </div>
  );
}
