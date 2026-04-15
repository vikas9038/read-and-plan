import { useState } from 'react';
import { Link } from 'react-router';
import { Mail } from 'lucide-react';
import classnames from 'classnames';
import style from './password-recovery-form.module.css';

export interface PasswordRecoveryFormProps {
  className?: string;
}

export function PasswordRecoveryForm({ className }: PasswordRecoveryFormProps) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setSent(true);
    setLoading(false);
  };

  return (
    <div className={classnames(style.root, className)}>
      <h1 className={style.title}>Forgot Password</h1>
      <p className={style.subtitle}>
        Enter your email address and we'll send you a password reset link.
      </p>

      {sent ? (
        <div className={style.successAlert}>
          <strong>Email sent!</strong>
          <span>Check your inbox at <strong>{email}</strong> for the password reset link.</span>
        </div>
      ) : (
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
                required
              />
            </div>
          </div>
          <button type="submit" className={style.submitBtn} disabled={loading}>
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>
      )}

      <div className={style.backLink}>
        Remember your password? <Link to="/login">Back to login</Link>
      </div>
    </div>
  );
}
