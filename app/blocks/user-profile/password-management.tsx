import { useState } from 'react';
import { Lock } from 'lucide-react';
import classnames from 'classnames';
import style from './password-management.module.css';
import { supabase } from '../../lib/supabase';

export interface PasswordManagementProps { className?: string; }

export function PasswordManagement({ className }: PasswordManagementProps) {
  const [form, setForm] = useState({ current: '', newPwd: '', confirm: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(false);
    setServerError('');

    const errs: Record<string, string> = {};
    if (!form.current) errs.current = 'Current password is required';
    if (form.newPwd.length < 8) errs.newPwd = 'Minimum 8 characters';
    if (form.newPwd !== form.confirm) errs.confirm = 'Passwords do not match';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);

    // Verify current password
    const { data: sessionData } = await supabase.auth.getSession();
    const email = sessionData?.session?.user?.email;
    if (!email) {
      setServerError('Session expired. Please log in again.');
      setLoading(false);
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password: form.current });
    if (signInError) {
      setErrors((prev) => ({ ...prev, current: 'Current password is incorrect' }));
      setLoading(false);
      return;
    }

    const { error: updateError } = await supabase.auth.updateUser({ password: form.newPwd });
    setLoading(false);

    if (updateError) {
      setServerError(updateError.message);
      return;
    }

    setSuccess(true);
    setForm({ current: '', newPwd: '', confirm: '' });
  };

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Change Password</h3>

      {success && (
        <div className="alert alert-success" style={{ marginBottom: 'var(--space-3)' }}>
          Password updated successfully!
        </div>
      )}
      {serverError && (
        <div className="alert alert-error" style={{ marginBottom: 'var(--space-3)' }}>
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className={style.grid}>
          <div className={style.formGroup}>
            <label className={style.label}>Current Password</label>
            <input
              className={style.input}
              type="password"
              placeholder="Enter current password"
              value={form.current}
              onChange={set('current')}
            />
            {errors.current && <span className={style.errorText}>{errors.current}</span>}
          </div>
          <div className={style.formGroup}>
            <label className={style.label}>New Password</label>
            <input
              className={style.input}
              type="password"
              placeholder="Min 8 characters"
              value={form.newPwd}
              onChange={set('newPwd')}
            />
            {errors.newPwd && <span className={style.errorText}>{errors.newPwd}</span>}
          </div>
          <div className={style.formGroup}>
            <label className={style.label}>Confirm New Password</label>
            <input
              className={style.input}
              type="password"
              placeholder="Repeat new password"
              value={form.confirm}
              onChange={set('confirm')}
            />
            {errors.confirm && <span className={style.errorText}>{errors.confirm}</span>}
          </div>
        </div>
        <div className={style.saveBtn}>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            <Lock size={16} /> {loading ? 'Updating...' : 'Update Password'}
          </button>
        </div>
      </form>
    </div>
  );
}
