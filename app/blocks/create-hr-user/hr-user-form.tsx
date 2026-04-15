import classnames from 'classnames';
import style from './hr-user-form.module.css';

export interface HrUserFormProps { className?: string; }

export function HrUserForm({ className }: HrUserFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>HR User Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Full Name *</label><input className={style.input} placeholder="Anita Singh" /></div>
        <div className={style.formGroup}><label className={style.label}>Email *</label><input className={style.input} type="email" placeholder="anita@techcorp.com" /></div>
        <div className={style.formGroup}><label className={style.label}>User ID *</label><input className={style.input} placeholder="anita.singh" /></div>
        <div className={style.formGroup}><label className={style.label}>Phone</label><input className={style.input} type="tel" placeholder="+91 9876543220" /></div>
        <div className={style.formGroup}><label className={style.label}>Password *</label><input className={style.input} type="password" placeholder="Min 8 characters" /></div>
        <div className={style.formGroup}><label className={style.label}>Confirm Password *</label><input className={style.input} type="password" placeholder="Repeat password" /></div>
        <div className={style.formGroup}><label className={style.label}>Assign to Branch/Team</label><select className={style.select}><option>Select...</option><option>Engineering Team</option><option>Sales Team</option><option>Mumbai Branch</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Account Status</label><select className={style.select}><option>Active</option><option>Inactive</option></select></div>
      </div>
    </div>
  );
}
