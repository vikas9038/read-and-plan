import { PayslipHeader } from '../blocks/payslip-management/payslip-header';
import { PayslipTable } from '../blocks/payslip-management/payslip-table';
import styles from './payslip-management.module.css';

export default function PayslipManagement() {
  return (
    <div className={styles.root}>
      <PayslipHeader />
      <PayslipTable />
    </div>
  );
}
