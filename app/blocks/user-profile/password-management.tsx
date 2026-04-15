import { Lock } from 'lucide-react';
import classnames from 'classnames';
import style from './password-management.module.css';

export interface PasswordManagementProps { className?: string; }

export function PasswordManagement({ className }: PasswordManagementProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Change Password</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Current Password</label><input className={style.input} type="password" placeholder="Enter current password" /></div>
        <div className={style.formGroup}><label className={style.label}>New Password</label><input className={style.input} type="password" placeholder="Min 8 characters" /></div>
        <div className={style.formGroup}><label className={style.label}>Confirm New Password</label><input className={style.input} type="password" placeholder="Repeat new password" /></div>
      </div>
      <div className={style.saveBtn}><button className="btn btn-primary"><Lock size={16} /> Update Password</button></div>
    </div>
  );
}
