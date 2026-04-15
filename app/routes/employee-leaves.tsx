import { LeaveBalance } from '../blocks/employee-leaves/leave-balance';
import { ApplyLeaveForm } from '../blocks/employee-leaves/apply-leave-form';
import { LeaveHistory } from '../blocks/employee-leaves/leave-history';
import styles from './employee-leaves.module.css';

export default function EmployeeLeaves() {
  return (
    <div className={styles.root}>
      <div className={styles.header}><h1>My Leaves</h1><p>Manage your leave requests and balance</p></div>
      <LeaveBalance />
      <ApplyLeaveForm />
      <LeaveHistory />
    </div>
  );
}
