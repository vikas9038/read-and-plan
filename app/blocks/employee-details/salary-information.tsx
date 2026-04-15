import classnames from 'classnames';
import style from './salary-information.module.css';

export interface SalaryInformationProps { className?: string; }

export function SalaryInformation({ className }: SalaryInformationProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Salary Structure</h3>
      <div className={style.grid}>
        <div className={style.field}><span className={style.fieldLabel}>Monthly CTC</span><span className={style.fieldValue}>₹50,000</span></div>
        <div className={style.field}><span className={style.fieldLabel}>Basic Salary</span><span className={style.fieldValue}>₹25,000</span></div>
        <div className={style.field}><span className={style.fieldLabel}>HRA</span><span className={style.fieldValue}>₹10,000</span></div>
        <div className={style.field}><span className={style.fieldLabel}>Allowances</span><span className={style.fieldValue}>₹5,000</span></div>
        <div className={style.field}><span className={style.fieldLabel}>PF Deduction</span><span className={style.fieldValue}>₹1,800</span></div>
        <div className={style.field}><span className={style.fieldLabel}>ESI Deduction</span><span className={style.fieldValue}>₹750</span></div>
        <div className={style.field}><span className={style.fieldLabel}>Prof. Tax</span><span className={style.fieldValue}>₹200</span></div>
        <div className={style.field}><span className={style.fieldLabel}>Net Salary</span><span className={classnames(style.fieldValue, style.total)}>₹42,250</span></div>
      </div>
    </div>
  );
}
