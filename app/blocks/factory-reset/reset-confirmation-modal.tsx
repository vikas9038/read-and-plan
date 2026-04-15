import { useState } from 'react';
import { useNavigate } from 'react-router';
import classnames from 'classnames';
import style from './reset-confirmation-modal.module.css';
import { supabase } from '../../lib/supabase';
import { markSuperAdminCreated } from '../../data/users';

export interface ResetConfirmationModalProps { className?: string; }

const CONFIRM_TEXT = 'RESET OMNIPAYROLL';

/** Keys to wipe on factory reset */
const LOCAL_STORAGE_PREFIXES = [
  'omnipayroll_',
];

function clearAllAppData() {
  const keysToDelete: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && LOCAL_STORAGE_PREFIXES.some((p) => key.startsWith(p))) {
      keysToDelete.push(key);
    }
  }
  keysToDelete.forEach((k) => localStorage.removeItem(k));
}

export function ResetConfirmationModal({ className }: ResetConfirmationModalProps) {
  const [confirmText, setConfirmText] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const isValid = confirmText === CONFIRM_TEXT && password.length >= 6;

  const handleReset = async () => {
    if (!isValid) return;
    setLoading(true);
    setError('');

    // Verify the current super-admin password by re-authenticating
    const { data: sessionData } = await supabase.auth.getSession();
    const email = sessionData?.session?.user?.email;
    if (!email) {
      setError('Unable to verify session. Please log in again.');
      setLoading(false);
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    if (signInError) {
      setError('Incorrect password. Factory reset aborted.');
      setLoading(false);
      return;
    }

    // Clear all app data from localStorage
    clearAllAppData();

    // Sign out so the super-admin signup page becomes accessible
    await supabase.auth.signOut();

    // Reset the super-admin flag so home redirects to signup
    // (clearAllAppData already removed it, but be explicit)
    localStorage.removeItem('omnipayroll_has_super_admin');

    // Navigate to signup
    navigate('/setup/super-admin-signup', { replace: true });
  };

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Confirm Factory Reset</h3>

      {error && (
        <div className="alert alert-error" style={{ marginBottom: 'var(--space-4)' }}>{error}</div>
      )}

      <div className={style.formGroup}>
        <label className={style.label}>Type confirmation text *</label>
        <span className={style.hint}>Type exactly: <strong>{CONFIRM_TEXT}</strong></span>
        <input
          className={style.input}
          placeholder={CONFIRM_TEXT}
          value={confirmText}
          onChange={(e) => setConfirmText(e.target.value)}
        />
      </div>

      <div className={style.formGroup}>
        <label className={style.label}>Enter your Super Admin password *</label>
        <input
          className={style.input}
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className={style.actions}>
        <button className="btn btn-secondary" onClick={() => navigate('/super-admin/settings')}>
          Cancel
        </button>
        <button
          className={style.resetBtn}
          disabled={!isValid || loading}
          onClick={handleReset}
        >
          {loading ? 'Resetting...' : 'Factory Reset Now'}
        </button>
      </div>
    </div>
  );
}
