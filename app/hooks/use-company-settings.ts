import { useState, useEffect } from 'react';

export interface CompanySettings {
  companyName: string;
  email: string;
  phone: string;
  website: string;
  timezone: string;
  address: string;
  gst: string;
  pan: string;
  currency: string;
  // Leave policy
  casualLeave: string;
  sickLeave: string;
  annualLeave: string;
  // Attendance policy
  workStartTime: string;
  workEndTime: string;
  halfDayHours: string;
  graceMinutes: string;
  // Payroll policy
  pfRate: string;
  esiRate: string;
  professionalTaxEnabled: boolean;
  tdsEnabled: boolean;
}

const DEFAULT: CompanySettings = {
  companyName: '', email: '', phone: '', website: '', timezone: 'Asia/Kolkata',
  address: '', gst: '', pan: '', currency: 'INR',
  casualLeave: '12', sickLeave: '12', annualLeave: '15',
  workStartTime: '09:00', workEndTime: '18:00', halfDayHours: '4', graceMinutes: '15',
  pfRate: '12', esiRate: '0.75', professionalTaxEnabled: true, tdsEnabled: false,
};

function storageKey(companyId: string) { return `omnipayroll_settings_${companyId}`; }

export function useCompanySettings(companyId?: string) {
  const [settings, setSettings] = useState<CompanySettings>(DEFAULT);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!companyId) return;
    try {
      const raw = localStorage.getItem(storageKey(companyId));
      if (raw) setSettings({ ...DEFAULT, ...JSON.parse(raw) });
    } catch { /* ignore */ }
  }, [companyId]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function setField<K extends keyof CompanySettings>(field: K, value: any) {
    setSettings((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  }

  function saveSettings() {
    if (!companyId) return;
    localStorage.setItem(storageKey(companyId), JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return { settings, setField, saveSettings, saved };
}
