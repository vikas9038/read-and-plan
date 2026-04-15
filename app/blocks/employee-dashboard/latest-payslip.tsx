import { Link } from 'react-router';
import classnames from 'classnames';
import style from './latest-payslip.module.css';

export interface LatestPayslipProps { className?: string; }

export function LatestPayslip({ className }: LatestPayslipProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h3 className={style.title}>Latest Payslip</h3>
        <span className={style.month}>December 2025</span>
      </div>
      <div className={style.netSalary}>₹37,250</div>
      <div className={style.breakdown}>
        <div className={style.item}><span className={style.itemLabel}>Earnings</span><span className={style.itemValue}>₹40,000</span></div>
        <div className={style.item}><span className={style.itemLabel}>Deductions</span><span className={style.itemValue}>₹2,750</span></div>
        <div className={style.item}><span className={style.itemLabel}>Basic</span><span className={style.itemValue}>₹25,000</span></div>
        <div className={style.item}><span className={style.itemLabel}>HRA</span><span className={style.itemValue}>₹10,000</span></div>
      </div>
      <Link to="/employee/payslips" className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', marginTop: 'var(--space-4)' }}>View Payslip</Link>
    </div>
  );
}
