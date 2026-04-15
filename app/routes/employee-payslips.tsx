import { PayslipHeader } from '../blocks/employee-payslips/payslip-header';
import { PayslipList } from '../blocks/employee-payslips/payslip-list';
import styles from './employee-payslips.module.css';

export default function EmployeePayslips() {
  return (
    <div className={styles.root}>
      <PayslipHeader />
      <PayslipList />
    </div>
  );
}
