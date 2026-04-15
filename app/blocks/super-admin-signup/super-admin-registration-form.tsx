import { useState } from 'react';
import { useNavigate } from 'react-router';
import { User, Mail, Lock, CheckCircle } from 'lucide-react';
import classnames from 'classnames';
import style from './super-admin-registration-form.module.css';
import { registerDynamicUser, markSuperAdminCreated } from '../../data/users';
import { supabase } from '../../lib/supabase';
import { ROLE_DASHBOARDS } from '../../data/mock';

export interface SuperAdminRegistrationFormProps {
  className?: string;
}

export function SuperAdminRegistrationForm({ className }: SuperAdminRegistrationFormProps) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const navigate = useNavigate();

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name) e.name = 'Full name is required';
    if (!form.email) e.email = 'Email is required';
    if (form.password.length < 8) e.password = 'Password must be at least 8 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    setServerError('');
    if (Object.keys(errs).length > 0) return;
    setLoading(true);

    const { error } = await registerDynamicUser({
      name: form.name,
      email: form.email,
      password: form.password,
      role: 'super-admin',
    });

    if (error) {
      setServerError(error);
      setLoading(false);
      return;
    }

    // Mark that a super admin exists so the redirect handler knows to go to /login
    markSuperAdminCreated();

    // Auto sign-in the user immediately after signup
    const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    });

    setLoading(false);

    if (signInError || !signInData.session) {
      // If email confirmation is required by Supabase, send to login
      setSuccess(true);
      setTimeout(() => navigate('/login', { replace: true }), 1500);
      return;
    }

    setSuccess(true);
    setTimeout(() => navigate(ROLE_DASHBOARDS['super-admin'], { replace: true }), 1500);
  };

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <div className={classnames(style.root, className)}>
      <h1 className={style.title}>Create Super Admin</h1>
      <p className={style.subtitle}>Set up the initial Super Admin account to get started with OmniPayroll.</p>

      {success && (
        <div className={style.successAlert}>
          <CheckCircle size={16} />
          Super Admin created successfully! Redirecting...
        </div>
      )}

      {serverError && (
        <div className={style.errorAlert}>
          {serverError}
        </div>
      )}

      <form className={style.form} onSubmit={handleSubmit}>
        <div className={style.formGroup}>
          <label className={style.label}>Full Name</label>
          <div className={style.inputWrapper}>
            <User className={style.inputIcon} />
            <input className={style.input} type="text" placeholder="John Smith" value={form.name} onChange={set('name')} />
          </div>
          {errors.name && <span className={style.errorText}>{errors.name}</span>}
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Email Address</label>
          <div className={style.inputWrapper}>
            <Mail className={style.inputIcon} />
            <input className={style.input} type="email" placeholder="admin@omnipayroll.com" value={form.email} onChange={set('email')} />
          </div>
          {errors.email && <span className={style.errorText}>{errors.email}</span>}
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Password</label>
          <div className={style.inputWrapper}>
            <Lock className={style.inputIcon} />
            <input className={style.input} type="password" placeholder="Minimum 8 characters" value={form.password} onChange={set('password')} />
          </div>
          {errors.password && <span className={style.errorText}>{errors.password}</span>}
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Confirm Password</label>
          <div className={style.inputWrapper}>
            <Lock className={style.inputIcon} />
            <input className={style.input} type="password" placeholder="Repeat password" value={form.confirm} onChange={set('confirm')} />
          </div>
          {errors.confirm && <span className={style.errorText}>{errors.confirm}</span>}
        </div>

        <button type="submit" className={style.submitBtn} disabled={loading || success}>
          {loading ? 'Creating Account...' : 'Create Super Admin Account'}
        </button>
      </form>
    </div>
  );
}
