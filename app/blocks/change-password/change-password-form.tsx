import { useState } from 'react';
import classnames from 'classnames';
import style from './change-password-form.module.css';

export interface ChangePasswordFormProps { className?: string; }

export function ChangePasswordForm({ className }: ChangePasswordFormProps) {
  const [form, setForm] = useState({ current: '', newPwd: '', confirm: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.current) errs.current = 'Current password is required';
    if (form.newPwd.length < 8) errs.newPwd = 'Min 8 characters';
    if (form.newPwd !== form.confirm) errs.confirm = 'Passwords do not match';
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSuccess(true);
  };

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Change Password</h3>
      {success && <div className="alert alert-success" style={{ marginBottom: 'var(--space-4)' }}>Password changed successfully!</div>}
      <form className={style.form} onSubmit={handleSubmit}>
        <div className={style.formGroup}><label className={style.label}>Current Password</label><input className={style.input} type="password" value={form.current} onChange={(e) => setForm(f => ({ ...f, current: e.target.value }))} />{errors.current && <span className={style.errorText}>{errors.current}</span>}</div>
        <div className={style.formGroup}><label className={style.label}>New Password</label><input className={style.input} type="password" value={form.newPwd} onChange={(e) => setForm(f => ({ ...f, newPwd: e.target.value }))} />{errors.newPwd && <span className={style.errorText}>{errors.newPwd}</span>}</div>
        <div className={style.formGroup}><label className={style.label}>Confirm New Password</label><input className={style.input} type="password" value={form.confirm} onChange={(e) => setForm(f => ({ ...f, confirm: e.target.value }))} />{errors.confirm && <span className={style.errorText}>{errors.confirm}</span>}</div>
        <button type="submit" className={style.submitBtn}>Change Password</button>
      </form>
    </div>
  );
}
