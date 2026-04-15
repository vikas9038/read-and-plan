import { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './payslip-branding.module.css';
import { useAuth } from '../../hooks/use-auth';

interface BrandingData {
  logoUrl: string;
  templateStyle: string;
  footerText: string;
}

const DEFAULT: BrandingData = { logoUrl: '', templateStyle: 'Modern', footerText: '' };

function storageKey(companyId: string) { return `omnipayroll_payslip_branding_${companyId}`; }

export interface PayslipBrandingProps { className?: string; }

export function PayslipBranding({ className }: PayslipBrandingProps) {
  const { user } = useAuth();
  const [branding, setBranding] = useState<BrandingData>(DEFAULT);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!user?.companyId) return;
    try {
      const raw = localStorage.getItem(storageKey(user.companyId));
      if (raw) setBranding({ ...DEFAULT, ...JSON.parse(raw) });
    } catch { /* ignore */ }
  }, [user?.companyId]);

  function setField<K extends keyof BrandingData>(key: K, value: BrandingData[K]) {
    setBranding((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  }

  function handleSave() {
    if (!user?.companyId) return;
    localStorage.setItem(storageKey(user.companyId), JSON.stringify(branding));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Payslip Branding</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Company Logo URL</label>
          <input className={style.input} value={branding.logoUrl} onChange={(e) => setField('logoUrl', e.target.value)} placeholder="https://..." />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Template Style</label>
          <select className={style.select} value={branding.templateStyle} onChange={(e) => setField('templateStyle', e.target.value)}>
            <option value="Modern">Modern</option>
            <option value="Classic">Classic</option>
            <option value="Minimal">Minimal</option>
          </select>
        </div>
        <div className={classnames(style.formGroup, style.fullWidth)}>
          <label className={style.label}>Footer Text</label>
          <textarea className={style.textarea} value={branding.footerText} onChange={(e) => setField('footerText', e.target.value)} placeholder="Custom footer text for payslips" />
        </div>
      </div>
      <div className={style.saveBtn}>
        <button className="btn btn-primary" onClick={handleSave} type="button">
          <Save size={16} /> Save Branding
        </button>
        {saved && <span className={style.savedMsg}>Saved!</span>}
      </div>
    </div>
  );
}
