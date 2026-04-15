import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './payroll-policy-settings.module.css';
import { useCompanySettings } from '../../hooks/use-company-settings';
import { useAuth } from '../../hooks/use-auth';

export interface PayrollPolicySettingsProps { className?: string; }

export function PayrollPolicySettings({ className }: PayrollPolicySettingsProps) {
  const { user } = useAuth();
  const { settings, setField, saveSettings, saved } = useCompanySettings(user?.companyId);

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Payroll Policy</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>PF Contribution Rate (%)</label>
          <input className={style.input} type="number" value={settings.pfRate} onChange={(e) => setField('pfRate', e.target.value)} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>ESI Rate (%)</label>
          <input className={style.input} type="number" step="0.01" value={settings.esiRate} onChange={(e) => setField('esiRate', e.target.value)} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>
            <input type="checkbox" checked={settings.professionalTaxEnabled} onChange={(e) => setField('professionalTaxEnabled', e.target.checked)} />
            {' '}Professional Tax Enabled
          </label>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>
            <input type="checkbox" checked={settings.tdsEnabled} onChange={(e) => setField('tdsEnabled', e.target.checked)} />
            {' '}TDS Deduction Enabled
          </label>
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
