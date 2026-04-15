import { EmployeesHeader } from '../blocks/hr-assigned-employees/employees-header';
import { EmployeesTable } from '../blocks/hr-assigned-employees/employees-table';
import styles from './hr-assigned-employees.module.css';

export default function HrAssignedEmployees() {
  return (
    <div className={styles.root}>
      <EmployeesHeader />
      <EmployeesTable />
    </div>
  );
}
