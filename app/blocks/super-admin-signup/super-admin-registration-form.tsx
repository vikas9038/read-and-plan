import { useState } from 'react';
import { useNavigate } from 'react-router';
import { User, Mail, Lock, CheckCircle, AlertCircle } from 'lucide-react';
import classnames from 'classnames';
import style from './super-admin-registration-form.module.css';
import { markSuperAdminCreated } from '../../data/users';
import { createSupabaseClient } from '../../lib/supabase';
import { ROLE_DASHBOARDS } from '../../data/mock';

export interface SuperAdminRegistrationFormProps {
  className?: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
}

export function SuperAdminRegistrationForm({
  className,
  supabaseUrl,
  supabaseAnonKey,
}: SuperAdminRegistrationFormProps) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const navigate = useNavigate();

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.email.trim()) e.email = 'Email is required';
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

    if (!supabaseUrl || !supabaseAnonKey) {
      setServerError(
        'Supabase is not configured. Ensure SUPABASE_URL and SUPABASE_ANON_KEY are saved as secrets in the Dazl project settings.'
      );
      return;
    }

    setLoading(true);

    const client = createSupabaseClient(supabaseUrl, supabaseAnonKey);

    // Step 1: Register via Supabase Auth
    const { data: signUpData, error: regError } = await client.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: {
          name: form.name,
          role: 'super-admin',
          avatar: form.name
            .split(' ')
            .map((w) => w[0])
            .join('')
            .toUpperCase()
            .slice(0, 2),
        },
      },
    });

    if (regError) {
      const msg =
        regError.message === 'Failed to fetch'
          ? `Failed to connect to Supabase (${supabaseUrl}). Check that the URL is correct and reachable.`
          : regError.message;
      setServerError(msg);
      setLoading(false);
      return;
    }

    // Mark super admin as created so home redirect goes to /login next time
    markSuperAdminCreated();

    // Step 2: Use session from signUp if available (email confirmation disabled)
    if (signUpData?.session) {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => navigate(ROLE_DASHBOARDS['super-admin'], { replace: true }), 800);
      return;
    }

    // Step 3: Try auto sign-in (works when email confirmation is disabled)
    const { data: signInData, error: signInError } = await client.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    });

    setLoading(false);

    if (signInData?.session) {
      setSuccess(true);
      setTimeout(() => navigate(ROLE_DASHBOARDS['super-admin'], { replace: true }), 800);
      return;
    }

    // Email confirmation required — treat signup as success, send to login
    if (signInError?.message?.toLowerCase().includes('email not confirmed')) {
      setSuccess(true);
      setTimeout(() => navigate('/login', { replace: true }), 1200);
      return;
    }

    setServerError(signInError?.message || 'Sign-in failed. Please try logging in manually.');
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
          Account created! Redirecting to dashboard...
        </div>
      )}

      {serverError && (
        <div className={style.errorAlert}>
          <AlertCircle size={16} />
          {serverError}
        </div>
      )}

      {!success && (
        <form className={style.form} onSubmit={handleSubmit}>
          <div className={style.formGroup}>
            <label className={style.label}>Full Name</label>
            <div className={style.inputWrapper}>
              <User className={style.inputIcon} />
              <input
                className={style.input}
                type="text"
                placeholder="John Smith"
                value={form.name}
                onChange={set('name')}
                autoComplete="name"
              />
            </div>
            {errors.name && <span className={style.errorText}>{errors.name}</span>}
          </div>

          <div className={style.formGroup}>
            <label className={style.label}>Email Address</label>
            <div className={style.inputWrapper}>
              <Mail className={style.inputIcon} />
              <input
                className={style.input}
                type="email"
                placeholder="admin@omnipayroll.com"
                value={form.email}
                onChange={set('email')}
                autoComplete="email"
              />
            </div>
            {errors.email && <span className={style.errorText}>{errors.email}</span>}
          </div>

          <div className={style.formGroup}>
            <label className={style.label}>Password</label>
            <div className={style.inputWrapper}>
              <Lock className={style.inputIcon} />
              <input
                className={style.input}
                type="password"
                placeholder="Minimum 8 characters"
                value={form.password}
                onChange={set('password')}
                autoComplete="new-password"
              />
            </div>
            {errors.password && <span className={style.errorText}>{errors.password}</span>}
          </div>

          <div className={style.formGroup}>
            <label className={style.label}>Confirm Password</label>
            <div className={style.inputWrapper}>
              <Lock className={style.inputIcon} />
              <input
                className={style.input}
                type="password"
                placeholder="Repeat password"
                value={form.confirm}
                onChange={set('confirm')}
                autoComplete="new-password"
              />
            </div>
            {errors.confirm && <span className={style.errorText}>{errors.confirm}</span>}
          </div>

          <button type="submit" className={style.submitBtn} disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Super Admin Account'}
          </button>
        </form>
      )}
    </div>
  );
}
