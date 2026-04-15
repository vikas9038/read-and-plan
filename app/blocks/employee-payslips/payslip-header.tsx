import classnames from 'classnames';
import style from './payslip-header.module.css';

export interface PayslipHeaderProps { className?: string; }

export function PayslipHeader({ className }: PayslipHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}><div className={style.left}><h1>My Payslips</h1><p>View and download your payslips</p></div></div>
      <div className={style.controls}>
        <select className="filter-select"><option>All Months</option><option>December 2025</option><option>November 2025</option></select>
      </div>
    </div>
  );
}
