import { useState } from 'react';
import { useNavigate } from 'react-router';
import { User, Mail, Lock, CheckCircle } from 'lucide-react';
import classnames from 'classnames';
import style from './super-admin-registration-form.module.css';
import { useAuth } from '../../hooks/use-auth';
import { registerDynamicUser } from '../../data/users';

export interface SuperAdminRegistrationFormProps {
  className?: string;
}

export function SuperAdminRegistrationForm({ className }: SuperAdminRegistrationFormProps) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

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
    if (Object.keys(errs).length > 0) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    // Register the new super admin so they can log in with these credentials
    const newUser = registerDynamicUser({
      name: form.name,
      email: form.email,
      password: form.password,
      role: 'super-admin',
    });

    // Auto-login the newly created super admin
    login(newUser);
    setSuccess(true);
    setTimeout(() => navigate('/super-admin/dashboard', { replace: true }), 1500);
    setLoading(false);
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
          Super Admin created successfully! Redirecting to login...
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
