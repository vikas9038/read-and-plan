import { DepartmentsHeader } from '../blocks/departments-management/departments-header';
import { DepartmentsTable } from '../blocks/departments-management/departments-table';
import styles from './departments-management.module.css';

export default function DepartmentsManagement() {
  return (
    <div className={styles.root}>
      <DepartmentsHeader />
      <DepartmentsTable />
    </div>
  );
}
