import { Link } from 'react-router';
import classnames from 'classnames';
import style from './payroll-status.module.css';

export interface PayrollStatusProps { className?: string; }

export function PayrollStatus({ className }: PayrollStatusProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h3 className={style.title}>Payroll Status</h3>
        <Link to="/company-admin/payroll" className="btn btn-secondary btn-sm">Process Payroll</Link>
      </div>
      <div className={style.grid}>
        <div className={style.stat}><div className={style.statValue}>₹24.8L</div><div className={style.statLabel}>Total Payroll</div></div>
        <div className={style.stat}><div className={style.statValue}>250</div><div className={style.statLabel}>Employees</div></div>
        <div className={style.stat}><div className={style.statValue}>Pending</div><div className={style.statLabel}>Status</div></div>
      </div>
    </div>
  );
}
