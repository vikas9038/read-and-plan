import { useState } from 'react';
import { useNavigate } from 'react-router';
import classnames from 'classnames';
import style from './reset-confirmation-modal.module.css';

export interface ResetConfirmationModalProps { className?: string; }

const CONFIRM_TEXT = 'RESET OMNIPAYROLL';

export function ResetConfirmationModal({ className }: ResetConfirmationModalProps) {
  const [confirmText, setConfirmText] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const isValid = confirmText === CONFIRM_TEXT && password.length >= 6;

  const handleReset = async () => {
    if (!isValid) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    navigate('/setup/super-admin-signup');
  };

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Confirm Factory Reset</h3>
      <div className={style.formGroup}>
        <label className={style.label}>Type confirmation text *</label>
        <span className={style.hint}>Type exactly: <strong>{CONFIRM_TEXT}</strong></span>
        <input className={style.input} placeholder={CONFIRM_TEXT} value={confirmText} onChange={(e) => setConfirmText(e.target.value)} />
      </div>
      <div className={style.formGroup}>
        <label className={style.label}>Enter your Super Admin password *</label>
        <input className={style.input} type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <div className={style.actions}>
        <button className="btn btn-secondary" onClick={() => navigate('/super-admin/settings')}>Cancel</button>
        <button className={style.resetBtn} disabled={!isValid || loading} onClick={handleReset}>
          {loading ? 'Resetting...' : 'Factory Reset Now'}
        </button>
      </div>
    </div>
  );
}
