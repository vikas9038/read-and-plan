import { PayslipHeader } from '../blocks/accountant-payslips/payslip-header';
import { PayslipTable } from '../blocks/accountant-payslips/payslip-table';
import styles from './accountant-payslips.module.css';

export default function AccountantPayslips() {
  return (
    <div className={styles.root}>
      <PayslipHeader />
      <PayslipTable />
    </div>
  );
}
