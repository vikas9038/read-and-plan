import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './leave-policy-settings.module.css';
import { useCompanySettings } from '../../hooks/use-company-settings';
import { useAuth } from '../../hooks/use-auth';

export interface LeavePolicySettingsProps { className?: string; }

export function LeavePolicySettings({ className }: LeavePolicySettingsProps) {
  const { user } = useAuth();
  const { settings, setField, saveSettings, saved } = useCompanySettings(user?.companyId);

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Leave Policy</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Casual Leave (days/year)</label>
          <input className={style.input} type="number" value={settings.casualLeave} onChange={(e) => setField('casualLeave', e.target.value)} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Sick Leave (days/year)</label>
          <input className={style.input} type="number" value={settings.sickLeave} onChange={(e) => setField('sickLeave', e.target.value)} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Annual Leave (days/year)</label>
          <input className={style.input} type="number" value={settings.annualLeave} onChange={(e) => setField('annualLeave', e.target.value)} />
        </div>
      </div>
      <div className={style.saveBtn}>
        <button className="btn btn-primary" onClick={saveSettings} type="button">
          <Save size={16} /> Save Changes
        </button>
        {saved && <span className={style.savedMsg}>Saved!</span>}
      </div>
    </div>
  );
}
