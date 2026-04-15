import { useState } from 'react';
import { useNavigate } from 'react-router';
import classnames from 'classnames';
import style from './reset-confirmation-modal.module.css';
import { supabase, getAdminClient } from '../../lib/supabase';

export interface ResetConfirmationModalProps { className?: string; }

const CONFIRM_TEXT = 'RESET OMNIPAYROLL';

/** Wipes every omnipayroll_* key from localStorage */
function clearAllAppData() {
  const toDelete: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith('omnipayroll_')) toDelete.push(key);
  }
  toDelete.forEach((k) => localStorage.removeItem(k));
  // Explicitly clear the super-admin flag so the home page redirects to signup
  localStorage.removeItem('omnipayroll_has_super_admin');
}

/**
 * Attempts to delete ALL users from Supabase Auth using the admin client.
 * Requires VITE_SUPABASE_SERVICE_ROLE_KEY to be configured.
 * Returns a status message describing what happened.
 */
async function deleteAllSupabaseUsers(): Promise<string> {
  const adminClient = getAdminClient();
  if (!adminClient) {
    return 'Note: Supabase user accounts were NOT deleted from the backend (service role key not configured). All local data and the current session have been cleared.';
  }

  // List all users (Supabase admin API, page size 1000)
  const { data, error } = await adminClient.auth.admin.listUsers({ perPage: 1000 });
  if (error) {
    return `Warning: Could not list users for deletion: ${error.message}. Local data has been cleared.`;
  }

  const users = data?.users ?? [];
  const failures: string[] = [];

  for (const u of users) {
    const { error: delErr } = await adminClient.auth.admin.deleteUser(u.id);
    if (delErr) failures.push(u.email ?? u.id);
  }

  if (failures.length > 0) {
    return `Reset complete. ${users.length - failures.length} user(s) deleted. Failed to delete: ${failures.join(', ')}.`;
  }

  return `Reset complete. All ${users.length} user account(s) have been permanently deleted from the backend.`;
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

    // Step 2: Delete ALL users from Supabase Auth backend
    await deleteAllSupabaseUsers();

    // Step 3: Wipe all local app data
    clearAllAppData();

    // Step 4: Sign out current session
    await supabase.auth.signOut();

    // Step 5: Redirect to super-admin signup
    navigate('/setup/super-admin-signup', { replace: true });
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
