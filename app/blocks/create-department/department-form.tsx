import classnames from 'classnames';
import style from './department-form.module.css';
import type { DepartmentFormData } from '../../hooks/use-create-department';

export interface DepartmentFormProps {
  className?: string;
  form: DepartmentFormData;
  errors: Partial<Record<keyof DepartmentFormData, string>>;
  setField: (field: keyof DepartmentFormData, value: string) => void;
}

export function DepartmentForm({ className, form, errors, setField }: DepartmentFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Department Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Department Name *</label>
          <input className={classnames(style.input, errors.name && style.inputError)} value={form.name} onChange={(e) => setField('name', e.target.value)} placeholder="e.g. Engineering" />
          {errors.name && <span className={style.error}>{errors.name}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Department Code *</label>
          <input className={classnames(style.input, errors.code && style.inputError)} value={form.code} onChange={(e) => setField('code', e.target.value)} placeholder="e.g. ENG" />
          {errors.code && <span className={style.error}>{errors.code}</span>}
        </div>
        <div className={classnames(style.formGroup, style.fullWidth)}>
          <label className={style.label}>Description</label>
          <textarea className={style.textarea} value={form.description} onChange={(e) => setField('description', e.target.value)} placeholder="Department description..." rows={3} />
        </div>
      </div>
    </div>
  );
}
