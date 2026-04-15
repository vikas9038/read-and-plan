import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './razorpay-configuration.module.css';
import { usePlatformSettings } from '../../hooks/use-platform-settings';

export interface RazorpayConfigurationProps { className?: string; }

export function RazorpayConfiguration({ className }: RazorpayConfigurationProps) {
  const { settings, setField, saveSection, saved } = usePlatformSettings();

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Razorpay Configuration</h3>
      <div className={style.section}>
        <div className={style.sectionLabel}>Test Environment <span className={style.testBadge}>TEST</span></div>
        <div className={style.grid}>
          <div className={style.formGroup}>
            <label className={style.label}>Test Key ID</label>
            <input className={style.input} value={settings.rzpTestKeyId} onChange={(e) => setField('rzpTestKeyId', e.target.value)} placeholder="rzp_test_..." />
          </div>
          <div className={style.formGroup}>
            <label className={style.label}>Test Key Secret</label>
            <input className={style.input} type="password" value={settings.rzpTestKeySecret} onChange={(e) => setField('rzpTestKeySecret', e.target.value)} placeholder="••••••••" />
          </div>
          <div className={style.formGroup}>
            <label className={style.label}>Webhook URL</label>
            <input className={style.input} value={settings.rzpWebhookUrl} onChange={(e) => setField('rzpWebhookUrl', e.target.value)} placeholder="https://..." />
          </div>
        </div>
      </div>
      <div className={style.section}>
        <div className={style.sectionLabel}>Live Environment <span className={style.liveBadge}>LIVE</span></div>
        <div className={style.grid}>
          <div className={style.formGroup}>
            <label className={style.label}>Live Key ID</label>
            <input className={style.input} value={settings.rzpLiveKeyId} onChange={(e) => setField('rzpLiveKeyId', e.target.value)} placeholder="rzp_live_..." />
          </div>
          <div className={style.formGroup}>
            <label className={style.label}>Live Key Secret</label>
            <input className={style.input} type="password" value={settings.rzpLiveKeySecret} onChange={(e) => setField('rzpLiveKeySecret', e.target.value)} placeholder="••••••••" />
          </div>
          <div className={style.formGroup}>
            <label className={style.label}>Webhook Secret</label>
            <input className={style.input} value={settings.rzpWebhookSecret} onChange={(e) => setField('rzpWebhookSecret', e.target.value)} placeholder="Webhook secret" />
          </div>
        </div>
      </div>
      <div className={style.saveBtn}>
        <button className="btn btn-primary" onClick={() => saveSection('razorpay')}>
          <Save size={16} /> Save Razorpay Settings
        </button>
        {saved === 'razorpay' && <span className={style.savedMsg}>Saved!</span>}
      </div>
    </div>
  );
}
