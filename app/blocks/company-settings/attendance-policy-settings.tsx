import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './attendance-policy-settings.module.css';
import { useCompanySettings } from '../../hooks/use-company-settings';
import { useAuth } from '../../hooks/use-auth';

export interface AttendancePolicySettingsProps { className?: string; }

export function AttendancePolicySettings({ className }: AttendancePolicySettingsProps) {
  const { user } = useAuth();
  const { settings, setField, saveSettings, saved } = useCompanySettings(user?.companyId);

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Attendance Policy</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Work Start Time</label>
          <input className={style.input} type="time" value={settings.workStartTime} onChange={(e) => setField('workStartTime', e.target.value)} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Work End Time</label>
          <input className={style.input} type="time" value={settings.workEndTime} onChange={(e) => setField('workEndTime', e.target.value)} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Half Day Hours</label>
          <input className={style.input} type="number" value={settings.halfDayHours} onChange={(e) => setField('halfDayHours', e.target.value)} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Grace Period (minutes)</label>
          <input className={style.input} type="number" value={settings.graceMinutes} onChange={(e) => setField('graceMinutes', e.target.value)} />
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
