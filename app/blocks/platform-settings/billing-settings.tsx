import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './billing-settings.module.css';

export interface BillingSettingsProps { className?: string; }

export function BillingSettings({ className }: BillingSettingsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Billing Settings</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Invoice Number Prefix</label><input className={style.input} defaultValue="INV-" /></div>
        <div className={style.formGroup}><label className={style.label}>Tax Name</label><input className={style.input} defaultValue="GST" /></div>
        <div className={style.formGroup}><label className={style.label}>Tax Rate (%)</label><input className={style.input} type="number" defaultValue="18" /></div>
        <div className={style.formGroup}><label className={style.label}>Invoice Due Days</label><input className={style.input} type="number" defaultValue="30" /></div>
        <div className={style.formGroup}><label className={style.label}>Payment Terms</label><select className={style.select}><option>Net 30</option><option>Net 15</option><option>Due on Receipt</option></select></div>
      </div>
      <div className={style.saveBtn}><button className="btn btn-primary"><Save size={16} /> Save Billing Settings</button></div>
    </div>
  );
}
