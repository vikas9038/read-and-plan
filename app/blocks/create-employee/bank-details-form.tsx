import classnames from 'classnames';
import style from './bank-details-form.module.css';

export interface BankDetailsFormProps { className?: string; }

export function BankDetailsForm({ className }: BankDetailsFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Bank Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Account Holder Name</label><input className={style.input} placeholder="Rahul Sharma" /></div>
        <div className={style.formGroup}><label className={style.label}>Account Number</label><input className={style.input} placeholder="123456789012" /></div>
        <div className={style.formGroup}><label className={style.label}>IFSC Code</label><input className={style.input} placeholder="HDFC0001234" /></div>
        <div className={style.formGroup}><label className={style.label}>Bank Name</label><input className={style.input} placeholder="HDFC Bank" /></div>
      </div>
    </div>
  );
}
