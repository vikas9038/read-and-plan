import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Lock } from 'lucide-react';
import classnames from 'classnames';
import style from './new-password-form.module.css';

export interface NewPasswordFormProps {
  className?: string;
}

export function NewPasswordForm({ className }: NewPasswordFormProps) {
  const [form, setForm] = useState({ password: '', confirm: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.password.length < 8) errs.password = 'Password must be at least 8 characters';
    if (form.password !== form.confirm) errs.confirm = 'Passwords do not match';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    navigate('/login');
    setLoading(false);
  };

  return (
    <div className={classnames(style.root, className)}>
      <h1 className={style.title}>Reset Password</h1>
      <p className={style.subtitle}>Enter your new password below.</p>
      <form className={style.form} onSubmit={handleSubmit}>
        <div className={style.formGroup}>
          <label className={style.label}>New Password</label>
          <div className={style.inputWrapper}>
            <Lock className={style.inputIcon} />
            <input
              type="password"
              className={style.input}
              placeholder="Minimum 8 characters"
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            />
          </div>
          {errors.password && <span className={style.errorText}>{errors.password}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Confirm New Password</label>
          <div className={style.inputWrapper}>
            <Lock className={style.inputIcon} />
            <input
              type="password"
              className={style.input}
              placeholder="Repeat password"
              value={form.confirm}
              onChange={(e) => setForm((f) => ({ ...f, confirm: e.target.value }))}
            />
          </div>
          {errors.confirm && <span className={style.errorText}>{errors.confirm}</span>}
        </div>
        <button type="submit" className={style.submitBtn} disabled={loading}>
          {loading ? 'Resetting...' : 'Reset Password'}
        </button>
      </form>
    </div>
  );
}
