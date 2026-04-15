import { useState } from 'react';
import { useNavigate } from 'react-router';
import classnames from 'classnames';
import style from './reset-confirmation-modal.module.css';
import { supabase, getAdminClient } from '../../lib/supabase';
import { markSuperAdminCreated } from '../../data/users';

export interface ResetConfirmationModalProps { className?: string; }

const CONFIRM_TEXT = 'RESET OMNIPAYROLL';

/** Wipes all omnipayroll_* keys AND Supabase session keys from localStorage */
function clearAllAppData() {
  const toDelete: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key) toDelete.push(key);
  }
  // Clear everything — Supabase session keys included
  toDelete.forEach((k) => localStorage.removeItem(k));
  // Explicitly ensure the super-admin flag is gone
  localStorage.removeItem('omnipayroll_has_super_admin');
  sessionStorage.clear();
}

/**
 * Attempts to delete ALL users from Supabase Auth using the admin client.
 * Requires VITE_SUPABASE_SERVICE_ROLE_KEY to be configured.
 */
async function deleteAllSupabaseUsers(): Promise<void> {
  const adminClient = getAdminClient();
  if (!adminClient) return;

  try {
    const { data } = await adminClient.auth.admin.listUsers({ perPage: 1000 });
    const users = data?.users ?? [];
    await Promise.allSettled(users.map((u) => adminClient.auth.admin.deleteUser(u.id)));
  } catch {
    // Best-effort — continue even if backend deletion fails
  }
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

    // Step 1: Verify current super-admin password via re-authentication
    let email: string | undefined;
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      email = sessionData?.session?.user?.email;
    } catch {
      // If Supabase unreachable, skip re-auth and proceed with reset
    }

    if (email) {
      try {
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) {
          setError('Incorrect password. Factory reset aborted.');
          setLoading(false);
          return;
        }
      } catch {
        // Network error — skip password check, proceed
      }
    }

    // Step 2: Delete ALL users from Supabase Auth backend (best-effort)
    await deleteAllSupabaseUsers();

    // Step 3: Sign out current session
    try {
      await supabase.auth.signOut();
    } catch {
      // ignore
    }

    // Step 4: Wipe ALL local storage + session storage
    clearAllAppData();

    // Step 5: Redirect to super-admin signup
    // Use window.location to force a full page reload — clears any in-memory auth state
    window.location.replace('/setup/super-admin-signup');
  };

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Confirm Factory Reset</h3>

      {error && (
        <div className={style.errorBox}>{error}</div>
      )}

      <div className={style.formGroup}>
        <label className={style.label}>Type confirmation text *</label>
        <span className={style.hint}>Type exactly: <strong>{CONFIRM_TEXT}</strong></span>
        <input
          className={style.input}
          placeholder={CONFIRM_TEXT}
          value={confirmText}
          onChange={(e) => setConfirmText(e.target.value)}
          disabled={loading}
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
          disabled={loading}
        />
      </div>

      {loading && (
        <div className={style.progressBox}>
          <div className={style.spinner} />
          <span>Deleting all users and data from backend… please wait.</span>
        </div>
      )}

      <div className={style.actions}>
        <button
          className="btn btn-secondary"
          onClick={() => navigate('/super-admin/settings')}
          disabled={loading}
        >
          Cancel
        </button>
        <button
          className={style.resetBtn}
          disabled={!isValid || loading}
          onClick={handleReset}
        >
          {loading ? 'Resetting…' : 'Factory Reset Now'}
        </button>
      </div>
    </div>
  );
}
