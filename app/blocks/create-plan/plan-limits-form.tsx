import classnames from 'classnames';
import style from './plan-limits-form.module.css';

export interface PlanLimitsFormProps {
  className?: string;
  defaultValues?: Record<string, string>;
}

export function PlanLimitsForm({ className, defaultValues = {} }: PlanLimitsFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Plan Limits</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Min Employee Limit</label>
          <input className={style.input} type="number" placeholder="1" defaultValue={defaultValues.minEmployees} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Max Employee Limit</label>
          <input className={style.input} type="number" placeholder="500" defaultValue={defaultValues.maxEmployees} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Additional Employee Cost (₹/employee)</label>
          <input className={style.input} type="number" placeholder="100" defaultValue={defaultValues.additionalCost} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Free Trial Days</label>
          <input className={style.input} type="number" placeholder="14" defaultValue={defaultValues.trialDays} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Grace Period Days</label>
          <input className={style.input} type="number" placeholder="7" defaultValue={defaultValues.graceDays} />
        </div>
      </div>
    </div>
  );
}
