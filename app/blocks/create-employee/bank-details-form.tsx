import classnames from 'classnames';
import style from './bank-details-form.module.css';
import type { EmployeeFormData } from '../../hooks/use-create-employee';

export interface BankDetailsFormProps {
  className?: string;
  form: EmployeeFormData;
  setField: (field: keyof EmployeeFormData, value: string) => void;
}

export function BankDetailsForm({ className, form, setField }: BankDetailsFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Bank Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Account Holder Name</label><input className={style.input} value={form.accountHolder} onChange={(e) => setField('accountHolder', e.target.value)} placeholder="Account holder name" /></div>
        <div className={style.formGroup}><label className={style.label}>Account Number</label><input className={style.input} value={form.accountNumber} onChange={(e) => setField('accountNumber', e.target.value)} placeholder="Account number" /></div>
        <div className={style.formGroup}><label className={style.label}>IFSC Code</label><input className={style.input} value={form.ifscCode} onChange={(e) => setField('ifscCode', e.target.value)} placeholder="IFSC code" /></div>
        <div className={style.formGroup}><label className={style.label}>Bank Name</label><input className={style.input} value={form.bankName} onChange={(e) => setField('bankName', e.target.value)} placeholder="Bank name" /></div>
      </div>
    </div>
  );
}
