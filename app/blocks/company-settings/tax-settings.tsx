import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './tax-settings.module.css';
import { useCompanySettings } from '../../hooks/use-company-settings';
import { useAuth } from '../../hooks/use-auth';

export interface TaxSettingsProps { className?: string; }

export function TaxSettings({ className }: TaxSettingsProps) {
  const { user } = useAuth();
  const { settings, setField, saveSettings, saved } = useCompanySettings(user?.companyId);

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Tax Settings</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Company PAN</label>
          <input className={style.input} value={settings.pan} onChange={(e) => setField('pan', e.target.value)} placeholder="PAN number" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>GST Number</label>
          <input className={style.input} value={settings.gst} onChange={(e) => setField('gst', e.target.value)} placeholder="GST registration number" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>PF Rate (%)</label>
          <input className={style.input} type="number" value={settings.pfRate} onChange={(e) => setField('pfRate', e.target.value)} placeholder="12" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>ESI Rate (%)</label>
          <input className={style.input} type="number" value={settings.esiRate} onChange={(e) => setField('esiRate', e.target.value)} placeholder="0.75" />
        </div>
      </div>
      <div className={style.saveBtn}>
        <button className="btn btn-primary" onClick={saveSettings} type="button">
          <Save size={16} /> Save Tax Settings
        </button>
        {saved && <span className={style.savedMsg}>Saved!</span>}
      </div>
    </div>
  );
}
