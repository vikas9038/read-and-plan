import classnames from 'classnames';
import style from './branch-form.module.css';
import type { BranchFormData } from '../../hooks/use-create-branch';

export interface BranchFormProps {
  className?: string;
  form: BranchFormData;
  errors: Partial<Record<keyof BranchFormData, string>>;
  setField: (field: keyof BranchFormData, value: string) => void;
}

export function BranchForm({ className, form, errors, setField }: BranchFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Branch Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Branch Name *</label>
          <input className={classnames(style.input, errors.name && style.inputError)} value={form.name} onChange={(e) => setField('name', e.target.value)} placeholder="e.g. Mumbai HQ" />
          {errors.name && <span className={style.error}>{errors.name}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Branch Code *</label>
          <input className={classnames(style.input, errors.code && style.inputError)} value={form.code} onChange={(e) => setField('code', e.target.value)} placeholder="e.g. MUM001" />
          {errors.code && <span className={style.error}>{errors.code}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Address Line 1</label>
          <input className={style.input} value={form.address1} onChange={(e) => setField('address1', e.target.value)} placeholder="Street address" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Address Line 2</label>
          <input className={style.input} value={form.address2} onChange={(e) => setField('address2', e.target.value)} placeholder="Area, landmark" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>City</label>
          <input className={style.input} value={form.city} onChange={(e) => setField('city', e.target.value)} placeholder="City" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>State</label>
          <input className={style.input} value={form.state} onChange={(e) => setField('state', e.target.value)} placeholder="State" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Country</label>
          <input className={style.input} value={form.country} onChange={(e) => setField('country', e.target.value)} placeholder="Country" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Pincode</label>
          <input className={style.input} value={form.pincode} onChange={(e) => setField('pincode', e.target.value)} placeholder="Pincode" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Phone</label>
          <input className={style.input} value={form.phone} onChange={(e) => setField('phone', e.target.value)} placeholder="Branch phone" />
        </div>
      </div>
    </div>
  );
}
