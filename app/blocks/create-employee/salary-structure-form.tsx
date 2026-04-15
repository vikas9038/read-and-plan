import classnames from 'classnames';
import style from './salary-structure-form.module.css';
import type { EmployeeFormData } from '../../hooks/use-create-employee';

export interface SalaryStructureFormProps {
  className?: string;
  form: EmployeeFormData;
  setField: (field: keyof EmployeeFormData, value: string) => void;
}

export function SalaryStructureForm({ className, form, setField }: SalaryStructureFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Salary Structure</h3>
      <div className={style.grid}>
        <div className={style.sectionLabel}>Earnings</div>
        <div className={style.formGroup}><label className={style.label}>Monthly CTC (₹)</label><input className={style.input} type="number" value={form.monthlyCTC} onChange={(e) => setField('monthlyCTC', e.target.value)} placeholder="0" /></div>
        <div className={style.formGroup}><label className={style.label}>Basic Salary (₹)</label><input className={style.input} type="number" value={form.basicSalary} onChange={(e) => setField('basicSalary', e.target.value)} placeholder="0" /></div>
        <div className={style.formGroup}><label className={style.label}>HRA (₹)</label><input className={style.input} type="number" value={form.hra} onChange={(e) => setField('hra', e.target.value)} placeholder="0" /></div>
        <div className={style.formGroup}><label className={style.label}>Allowances (₹)</label><input className={style.input} type="number" value={form.allowances} onChange={(e) => setField('allowances', e.target.value)} placeholder="0" /></div>
        <div className={style.sectionLabel}>Deductions</div>
        <div className={style.formGroup}><label className={style.label}>PF (₹)</label><input className={style.input} type="number" value={form.pf} onChange={(e) => setField('pf', e.target.value)} placeholder="0" /></div>
        <div className={style.formGroup}><label className={style.label}>ESI (₹)</label><input className={style.input} type="number" value={form.esi} onChange={(e) => setField('esi', e.target.value)} placeholder="0" /></div>
        <div className={style.formGroup}><label className={style.label}>Professional Tax (₹)</label><input className={style.input} type="number" value={form.professionalTax} onChange={(e) => setField('professionalTax', e.target.value)} placeholder="0" /></div>
        <div className={style.formGroup}><label className={style.label}>TDS (₹)</label><input className={style.input} type="number" value={form.tds} onChange={(e) => setField('tds', e.target.value)} placeholder="0" /></div>
      </div>
    </div>
  );
}
