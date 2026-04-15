import classnames from 'classnames';
import style from './tax-details-form.module.css';
import type { EmployeeFormData } from '../../hooks/use-create-employee';

export interface TaxDetailsFormProps {
  className?: string;
  form: EmployeeFormData;
  setField: (field: keyof EmployeeFormData, value: string) => void;
}

export function TaxDetailsForm({ className, form, setField }: TaxDetailsFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Tax Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>PAN Number</label><input className={style.input} value={form.pan} onChange={(e) => setField('pan', e.target.value)} placeholder="PAN number" /></div>
        <div className={style.formGroup}><label className={style.label}>Aadhaar Number</label><input className={style.input} value={form.aadhaar} onChange={(e) => setField('aadhaar', e.target.value)} placeholder="Aadhaar number" /></div>
        <div className={style.formGroup}>
          <label className={style.label}>TDS Applicable</label>
          <select className={style.select} value={form.tdsApplicable} onChange={(e) => setField('tdsApplicable', e.target.value)}>
            <option value="">Select...</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>
      </div>
    </div>
  );
}
