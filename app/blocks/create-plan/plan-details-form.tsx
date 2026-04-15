import classnames from 'classnames';
import style from './plan-details-form.module.css';

export interface PlanDetailsFormProps {
  className?: string;
  defaultValues?: Record<string, string>;
}

export function PlanDetailsForm({ className, defaultValues = {} }: PlanDetailsFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Plan Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Plan Name *</label>
          <input className={style.input} placeholder="Enterprise" defaultValue={defaultValues.name} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Plan Code *</label>
          <input className={style.input} placeholder="ENTERPRISE" defaultValue={defaultValues.code} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Plan Type</label>
          <select className={style.select}>
            <option>Monthly</option>
            <option>Yearly</option>
            <option>Both</option>
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Status</label>
          <select className={style.select}>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Monthly Price (₹) *</label>
          <input className={style.input} type="number" placeholder="29999" defaultValue={defaultValues.monthlyPrice} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Yearly Price (₹) *</label>
          <input className={style.input} type="number" placeholder="299999" defaultValue={defaultValues.yearlyPrice} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Currency</label>
          <select className={style.select}>
            <option>INR</option>
            <option>USD</option>
            <option>EUR</option>
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Setup Fee (₹)</label>
          <input className={style.input} type="number" placeholder="0" defaultValue={defaultValues.setupFee} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Discount (%)</label>
          <input className={style.input} type="number" placeholder="0" defaultValue={defaultValues.discount} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Tax (%)</label>
          <input className={style.input} type="number" placeholder="18" defaultValue={defaultValues.tax} />
        </div>
        <div className={classnames(style.formGroup, style.fullWidth)}>
          <label className={style.label}>Description</label>
          <textarea className={style.textarea} placeholder="Plan description..." defaultValue={defaultValues.description} />
        </div>
      </div>
    </div>
  );
}
