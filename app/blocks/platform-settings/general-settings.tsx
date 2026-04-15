import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './general-settings.module.css';

export interface GeneralSettingsProps { className?: string; }

export function GeneralSettings({ className }: GeneralSettingsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>General Settings</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>App Name</label><input className={style.input} defaultValue="OmniPayroll" /></div>
        <div className={style.formGroup}><label className={style.label}>Currency</label><select className={style.select}><option>INR - Indian Rupee</option><option>USD - US Dollar</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Timezone</label><select className={style.select}><option>Asia/Kolkata (IST)</option><option>UTC</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Language</label><select className={style.select}><option>English</option><option>Hindi</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Invoice Prefix</label><input className={style.input} defaultValue="INV-" /></div>
      </div>
      <div className={style.saveBtn}><button className="btn btn-primary"><Save size={16} /> Save Settings</button></div>
    </div>
  );
}
