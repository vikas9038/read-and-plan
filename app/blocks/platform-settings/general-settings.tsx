import { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './general-settings.module.css';
import { usePlatformSettings } from '../../hooks/use-platform-settings';

export interface GeneralSettingsProps { className?: string; }

export function GeneralSettings({ className }: GeneralSettingsProps) {
  const { settings, setField, saveSection, saved } = usePlatformSettings();

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>General Settings</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>App Name</label>
          <input className={style.input} value={settings.appName} onChange={(e) => setField('appName', e.target.value)} placeholder="App name" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Currency</label>
          <select className={style.select} value={settings.currency} onChange={(e) => setField('currency', e.target.value)}>
            <option value="INR">INR - Indian Rupee</option>
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Timezone</label>
          <select className={style.select} value={settings.timezone} onChange={(e) => setField('timezone', e.target.value)}>
            <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
            <option value="UTC">UTC</option>
            <option value="America/New_York">America/New_York (EST)</option>
            <option value="Europe/London">Europe/London (GMT)</option>
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Language</label>
          <select className={style.select} value={settings.language} onChange={(e) => setField('language', e.target.value)}>
            <option value="English">English</option>
            <option value="Hindi">Hindi</option>
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Invoice Prefix</label>
          <input className={style.input} value={settings.invoicePrefix} onChange={(e) => setField('invoicePrefix', e.target.value)} placeholder="INV-" />
        </div>
      </div>
      <div className={style.saveBtn}>
        <button className="btn btn-primary" onClick={() => saveSection('general')}>
          <Save size={16} /> Save Settings
        </button>
        {saved === 'general' && <span className={style.savedMsg}>Saved!</span>}
      </div>
    </div>
  );
}
