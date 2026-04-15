import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './company-information-settings.module.css';

export interface CompanyInformationSettingsProps { className?: string; }

export function CompanyInformationSettings({ className }: CompanyInformationSettingsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Company Information</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Company Name</label><input className={style.input} defaultValue="TechCorp Pvt Ltd" /></div>
        <div className={style.formGroup}><label className={style.label}>Email</label><input className={style.input} defaultValue="admin@techcorp.com" /></div>
        <div className={style.formGroup}><label className={style.label}>Phone</label><input className={style.input} defaultValue="+91 9876543210" /></div>
        <div className={style.formGroup}><label className={style.label}>Website</label><input className={style.input} defaultValue="https://techcorp.com" /></div>
        <div className={style.formGroup}><label className={style.label}>Timezone</label><select className={style.select}><option>Asia/Kolkata (IST)</option></select></div>
      </div>
      <div className={style.saveBtn}><button className="btn btn-primary"><Save size={16} /> Save Changes</button></div>
    </div>
  );
}
