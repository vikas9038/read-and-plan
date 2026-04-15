import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './leave-policy-settings.module.css';

export interface LeavePolicySettingsProps { className?: string; }

export function LeavePolicySettings({ className }: LeavePolicySettingsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Leave Policy</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Casual Leaves / Year</label><input className={style.input} type="number" defaultValue="12" /></div>
        <div className={style.formGroup}><label className={style.label}>Sick Leaves / Year</label><input className={style.input} type="number" defaultValue="12" /></div>
        <div className={style.formGroup}><label className={style.label}>Annual Leaves / Year</label><input className={style.input} type="number" defaultValue="15" /></div>
        <div className={style.formGroup}><label className={style.label}>Leave Approval Workflow</label><select className={style.select}><option>HR Approves</option><option>Manager Approves</option><option>Auto Approve</option></select></div>
      </div>
      <div className={style.saveBtn}><button className="btn btn-primary"><Save size={16} /> Save Policy</button></div>
    </div>
  );
}
