import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './payroll-policy-settings.module.css';

export interface PayrollPolicySettingsProps { className?: string; }

export function PayrollPolicySettings({ className }: PayrollPolicySettingsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Payroll Policy</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Free Leaves Per Month</label><input className={style.input} type="number" defaultValue="2" /></div>
        <div className={style.formGroup}><label className={style.label}>Salary Cycle</label><select className={style.select}><option>Monthly (Last day)</option><option>Monthly (1st of next)</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Salary Calculation</label><select className={style.select}><option>Days in Month</option><option>Fixed 30 Days</option></select></div>
        <div className={style.formGroup}><label className={style.label}>PF Employer (%)</label><input className={style.input} type="number" defaultValue="12" /></div>
        <div className={style.formGroup}><label className={style.label}>ESI Rate (%)</label><input className={style.input} type="number" defaultValue="3.25" /></div>
      </div>
      <div className={style.saveBtn}><button className="btn btn-primary"><Save size={16} /> Save Policy</button></div>
    </div>
  );
}
