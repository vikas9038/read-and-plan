import classnames from 'classnames';
import style from './salary-structure-form.module.css';

export interface SalaryStructureFormProps { className?: string; }

export function SalaryStructureForm({ className }: SalaryStructureFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Salary Structure</h3>
      <div className={style.grid}>
        <div className={style.sectionLabel}>Earnings</div>
        <div className={style.formGroup}><label className={style.label}>Monthly CTC (₹)</label><input className={style.input} type="number" placeholder="50000" /></div>
        <div className={style.formGroup}><label className={style.label}>Basic Salary (₹)</label><input className={style.input} type="number" placeholder="25000" /></div>
        <div className={style.formGroup}><label className={style.label}>HRA (₹)</label><input className={style.input} type="number" placeholder="10000" /></div>
        <div className={style.formGroup}><label className={style.label}>Allowances (₹)</label><input className={style.input} type="number" placeholder="5000" /></div>
        <div className={style.sectionLabel}>Deductions</div>
        <div className={style.formGroup}><label className={style.label}>PF (₹)</label><input className={style.input} type="number" placeholder="1800" /></div>
        <div className={style.formGroup}><label className={style.label}>ESI (₹)</label><input className={style.input} type="number" placeholder="750" /></div>
        <div className={style.formGroup}><label className={style.label}>Professional Tax (₹)</label><input className={style.input} type="number" placeholder="200" /></div>
        <div className={style.formGroup}><label className={style.label}>TDS (₹)</label><input className={style.input} type="number" placeholder="0" /></div>
      </div>
    </div>
  );
}
