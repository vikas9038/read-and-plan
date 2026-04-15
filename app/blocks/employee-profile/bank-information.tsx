import classnames from 'classnames';
import style from './bank-information.module.css';

export interface BankInformationProps { className?: string; }

export function BankInformation({ className }: BankInformationProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Bank Information (Read-Only)</h3>
      <div className={style.grid}>
        <div className={style.field}><span className={style.fieldLabel}>Account Holder</span><span className={style.fieldValue}>Rahul Sharma</span></div>
        <div className={style.field}><span className={style.fieldLabel}>Account Number</span><span className={style.fieldValue}>****6789012</span></div>
        <div className={style.field}><span className={style.fieldLabel}>IFSC Code</span><span className={style.fieldValue}>HDFC0001234</span></div>
        <div className={style.field}><span className={style.fieldLabel}>Bank Name</span><span className={style.fieldValue}>HDFC Bank</span></div>
        <div className={style.field}><span className={style.fieldLabel}>PAN</span><span className={style.fieldValue}>ABCDE1234F</span></div>
      </div>
    </div>
  );
}
