import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Mail, Lock, AlertCircle, LogIn } from 'lucide-react';
import classnames from 'classnames';
import style from './login-form.module.css';
import { ROLE_DASHBOARDS } from '../../data/mock';
import { useAuth } from '../../hooks/use-auth';
import { supabase } from '../../lib/supabase';

export interface LoginFormProps {
  className?: string;
}

export function LoginForm({ className }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }
    setLoading(true);
    setError('');

    const { error: authError } = await login(email, password);
    if (authError) {
      setError(authError);
      setLoading(false);
      return;
    }

    // Session is set — useAuth will update user; read role from Supabase session directly.
    const { data } = await supabase.auth.getSession();
    const meta = data?.session?.user?.user_metadata ?? {};
    const role = meta.role ?? 'super-admin';
    navigate(ROLE_DASHBOARDS[role as keyof typeof ROLE_DASHBOARDS], { replace: true });
    setLoading(false);
  };

  return (
    <div className={classnames(style.root, className)}>
      <h1 className={style.title}>Welcome back</h1>
      <p className={style.subtitle}>Sign in to your OmniPayroll account</p>

      {error && (
        <div className={style.errorAlert}>
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      <form className={style.form} onSubmit={handleSubmit}>
        <div className={style.formGroup}>
          <label className={style.label} htmlFor="email">Email Address</label>
          <div className={style.inputWrapper}>
            <Mail className={style.inputIcon} />
            <input
              id="email"
              type="email"
              className={style.input}
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>
        </div>

        <div className={style.formGroup}>
          <label className={style.label} htmlFor="password">Password</label>
          <div className={style.inputWrapper}>
            <Lock className={style.inputIcon} />
            <input
              id="password"
              type="password"
              className={style.input}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>
        </div>

        <div className={style.row}>
          <label className={style.checkboxLabel}>
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            Remember me
          </label>
          <Link to="/forgot-password" className={style.forgotLink}>Forgot password?</Link>
        </div>

        <button type="submit" className={style.submitBtn} disabled={loading}>
          {loading ? <span className="spinner" /> : <LogIn size={18} />}
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
    </div>
  );
}
