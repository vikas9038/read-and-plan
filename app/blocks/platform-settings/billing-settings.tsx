import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './billing-settings.module.css';
import { usePlatformSettings } from '../../hooks/use-platform-settings';

export interface BillingSettingsProps { className?: string; }

export function BillingSettings({ className }: BillingSettingsProps) {
  const { settings, setField, saveSection, saved } = usePlatformSettings();

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Billing Settings</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Invoice Number Prefix</label>
          <input className={style.input} value={settings.invoicePrefix} onChange={(e) => setField('invoicePrefix', e.target.value)} placeholder="INV-" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Tax Name</label>
          <input className={style.input} value={settings.taxName} onChange={(e) => setField('taxName', e.target.value)} placeholder="GST" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Tax Rate (%)</label>
          <input className={style.input} type="number" value={settings.taxRate} onChange={(e) => setField('taxRate', e.target.value)} placeholder="18" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Invoice Due Days</label>
          <input className={style.input} type="number" value={settings.invoiceDueDays} onChange={(e) => setField('invoiceDueDays', e.target.value)} placeholder="30" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Payment Terms</label>
          <select className={style.select} value={settings.paymentTerms} onChange={(e) => setField('paymentTerms', e.target.value)}>
            <option value="Net 30">Net 30</option>
            <option value="Net 15">Net 15</option>
            <option value="Due on Receipt">Due on Receipt</option>
          </select>
        </div>
      </div>
      <div className={style.saveBtn}>
        <button className="btn btn-primary" onClick={() => saveSection('billing')}>
          <Save size={16} /> Save Billing Settings
        </button>
        {saved === 'billing' && <span className={style.savedMsg}>Saved!</span>}
      </div>
    </div>
  );
}
