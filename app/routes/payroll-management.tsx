import { PayrollHeader } from '../blocks/payroll-management/payroll-header';
import { PayrollSummary } from '../blocks/payroll-management/payroll-summary';
import { PayrollTable } from '../blocks/payroll-management/payroll-table';
import { PayrollActions } from '../blocks/payroll-management/payroll-actions';
import styles from './payroll-management.module.css';

export default function PayrollManagement() {
  return (
    <div className={styles.root}>
      <PayrollHeader />
      <PayrollSummary />
      <PayrollTable />
      <PayrollActions />
    </div>
  );
}
