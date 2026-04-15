import { EmployeeManagementHeader } from '../blocks/employee-management/employee-management-header';
import { EmployeesTable } from '../blocks/employee-management/employees-table';
import styles from './employee-management.module.css';

export default function EmployeeManagement() {
  return (
    <div className={styles.root}>
      <EmployeeManagementHeader />
      <EmployeesTable />
    </div>
  );
}
