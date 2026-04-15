import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './tax-settings.module.css';

export interface TaxSettingsProps { className?: string; }

export function TaxSettings({ className }: TaxSettingsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Tax Settings</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Company PAN</label><input className={style.input} defaultValue="AAACT2727Q" /></div>
        <div className={style.formGroup}><label className={style.label}>Company TAN</label><input className={style.input} defaultValue="PNET00097D" /></div>
        <div className={style.formGroup}><label className={style.label}>GST Number</label><input className={style.input} defaultValue="27AAACT2727Q1ZP" /></div>
        <div className={style.formGroup}><label className={style.label}>TDS Rate (%)</label><input className={style.input} type="number" defaultValue="10" /></div>
      </div>
      <div className={style.saveBtn}><button className="btn btn-primary"><Save size={16} /> Save Tax Settings</button></div>
    </div>
  );
}
