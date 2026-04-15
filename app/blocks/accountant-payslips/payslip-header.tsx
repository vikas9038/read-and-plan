import classnames from 'classnames';
import style from './payslip-header.module.css';

export interface PayslipHeaderProps { className?: string; }

export function PayslipHeader({ className }: PayslipHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}><div className={style.left}><h1>Payslips</h1><p>View and download generated payslips</p></div></div>
      <div className={style.controls}>
        <select className="filter-select"><option>December 2025</option><option>November 2025</option></select>
        <select className="filter-select"><option>All Employees</option></select>
      </div>
    </div>
  );
}
