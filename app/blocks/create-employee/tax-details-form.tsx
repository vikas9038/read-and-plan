import classnames from 'classnames';
import style from './tax-details-form.module.css';

export interface TaxDetailsFormProps { className?: string; }

export function TaxDetailsForm({ className }: TaxDetailsFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Tax Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>PAN Number</label><input className={style.input} placeholder="ABCDE1234F" /></div>
        <div className={style.formGroup}><label className={style.label}>Aadhaar Number</label><input className={style.input} placeholder="1234 5678 9012" /></div>
        <div className={style.formGroup}><label className={style.label}>TDS Applicable</label><input className={style.input} placeholder="Yes/No" /></div>
      </div>
    </div>
  );
}
