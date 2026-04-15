import { PayrollHeader } from '../blocks/accountant-payroll/payroll-header';
import { PayrollSummary } from '../blocks/accountant-payroll/payroll-summary';
import { PayrollTable } from '../blocks/accountant-payroll/payroll-table';
import styles from './accountant-payroll.module.css';

export default function AccountantPayroll() {
  return (
    <div className={styles.root}>
      <PayrollHeader />
      <PayrollSummary />
      <PayrollTable />
    </div>
  );
}
