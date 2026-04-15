import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Mail, Lock, AlertCircle, LogIn } from 'lucide-react';
import classnames from 'classnames';
import style from './login-form.module.css';
import { ROLE_DASHBOARDS } from '../../data/mock';
import { useAuth } from '../../hooks/use-auth';
import { findUserByCredentials } from '../../data/users';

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
    await new Promise((r) => setTimeout(r, 600));

    const user = findUserByCredentials(email, password);
    if (!user) {
      setError('Invalid email or password. Please try again.');
      setLoading(false);
      return;
    }

    login(user);
    navigate(ROLE_DASHBOARDS[user.role], { replace: true });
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

      <div className={style.demoCredentials}>
        <p className={style.demoTitle}>Demo credentials:</p>
        <p className={style.demoItem}><strong>Super Admin:</strong> superadmin@omnipayroll.com</p>
        <p className={style.demoItem}><strong>Company Admin:</strong> admin@acmecorp.com</p>
        <p className={style.demoItem}><strong>HR:</strong> hr@acmecorp.com</p>
        <p className={style.demoItem}><strong>Accountant:</strong> accountant@acmecorp.com</p>
        <p className={style.demoItem}><strong>Employee:</strong> employee@acmecorp.com</p>
        <p className={style.demoItem}><em>Password for all: password123</em></p>
      </div>
    </div>
  );
}
