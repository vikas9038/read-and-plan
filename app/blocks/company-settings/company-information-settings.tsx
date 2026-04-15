import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './company-information-settings.module.css';
import { useCompanySettings } from '../../hooks/use-company-settings';
import { useAuth } from '../../hooks/use-auth';

export interface CompanyInformationSettingsProps { className?: string; }

const TIMEZONES = ['Asia/Kolkata', 'UTC', 'America/New_York', 'Europe/London', 'Asia/Dubai', 'Asia/Singapore'];

export function CompanyInformationSettings({ className }: CompanyInformationSettingsProps) {
  const { user } = useAuth();
  const { settings, setField, saveSettings, saved } = useCompanySettings(user?.companyId);

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Company Information</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Company Name</label>
          <input className={style.input} value={settings.companyName} onChange={(e) => setField('companyName', e.target.value)} placeholder="Company name" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Email</label>
          <input className={style.input} type="email" value={settings.email} onChange={(e) => setField('email', e.target.value)} placeholder="admin@company.com" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Phone</label>
          <input className={style.input} value={settings.phone} onChange={(e) => setField('phone', e.target.value)} placeholder="+91 XXXXXXXXXX" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Website</label>
          <input className={style.input} value={settings.website} onChange={(e) => setField('website', e.target.value)} placeholder="https://company.com" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>GST Number</label>
          <input className={style.input} value={settings.gst} onChange={(e) => setField('gst', e.target.value)} placeholder="GST registration number" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>PAN</label>
          <input className={style.input} value={settings.pan} onChange={(e) => setField('pan', e.target.value)} placeholder="PAN number" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Timezone</label>
          <select className={style.select} value={settings.timezone} onChange={(e) => setField('timezone', e.target.value)}>
            {TIMEZONES.map((tz) => <option key={tz} value={tz}>{tz}</option>)}
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Currency</label>
          <select className={style.select} value={settings.currency} onChange={(e) => setField('currency', e.target.value)}>
            <option value="INR">INR (₹)</option>
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
          </select>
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
