import classnames from 'classnames';
import style from './accountant-user-form.module.css';

export interface AccountantUserFormProps { className?: string; }

export function AccountantUserForm({ className }: AccountantUserFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Accountant User Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Full Name *</label><input className={style.input} placeholder="Vikram Rao" /></div>
        <div className={style.formGroup}><label className={style.label}>Email *</label><input className={style.input} type="email" placeholder="vikram@techcorp.com" /></div>
        <div className={style.formGroup}><label className={style.label}>User ID *</label><input className={style.input} placeholder="vikram.rao" /></div>
        <div className={style.formGroup}><label className={style.label}>Phone</label><input className={style.input} type="tel" placeholder="+91 9876543230" /></div>
        <div className={style.formGroup}><label className={style.label}>Password *</label><input className={style.input} type="password" placeholder="Min 8 characters" /></div>
        <div className={style.formGroup}><label className={style.label}>Confirm Password *</label><input className={style.input} type="password" placeholder="Repeat password" /></div>
        <div className={style.formGroup}><label className={style.label}>Account Status</label><select className={style.select}><option>Active</option><option>Inactive</option></select></div>
      </div>
    </div>
  );
}
