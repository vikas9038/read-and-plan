import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './payslip-branding.module.css';

export interface PayslipBrandingProps { className?: string; }

export function PayslipBranding({ className }: PayslipBrandingProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Payslip Branding</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Company Logo URL</label><input className={style.input} placeholder="https://..." /></div>
        <div className={style.formGroup}><label className={style.label}>Template Style</label><select className={style.select}><option>Modern</option><option>Classic</option><option>Minimal</option></select></div>
        <div className={style.formGroup} style={{ gridColumn: '1/-1' }}><label className={style.label}>Footer Text</label><textarea className={style.textarea} placeholder="Custom footer text for payslips" /></div>
      </div>
      <div className={style.saveBtn}><button className="btn btn-primary"><Save size={16} /> Save Branding</button></div>
    </div>
  );
}
