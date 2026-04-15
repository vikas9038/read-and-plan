import { useState, useEffect } from 'react';

export interface PlatformSettings {
  // General
  appName: string;
  currency: string;
  timezone: string;
  language: string;
  invoicePrefix: string;
  // Billing
  taxName: string;
  taxRate: string;
  invoiceDueDays: string;
  paymentTerms: string;
  // Razorpay
  rzpTestKeyId: string;
  rzpTestKeySecret: string;
  rzpWebhookUrl: string;
  rzpLiveKeyId: string;
  rzpLiveKeySecret: string;
  rzpWebhookSecret: string;
}

const STORAGE_KEY = 'omnipayroll_platform_settings';

const DEFAULT: PlatformSettings = {
  appName: 'OmniPayroll',
  currency: 'INR',
  timezone: 'Asia/Kolkata',
  language: 'English',
  invoicePrefix: 'INV-',
  taxName: 'GST',
  taxRate: '18',
  invoiceDueDays: '30',
  paymentTerms: 'Net 30',
  rzpTestKeyId: '',
  rzpTestKeySecret: '',
  rzpWebhookUrl: '',
  rzpLiveKeyId: '',
  rzpLiveKeySecret: '',
  rzpWebhookSecret: '',
};

function loadSettings(): PlatformSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT, ...JSON.parse(raw) } : { ...DEFAULT };
  } catch {
    return { ...DEFAULT };
  }
}

export function usePlatformSettings() {
  const [settings, setSettings] = useState<PlatformSettings>(DEFAULT);
  const [saved, setSaved] = useState<string | null>(null);

  useEffect(() => {
    setSettings(loadSettings());
  }, []);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function setField<K extends keyof PlatformSettings>(field: K, value: any) {
    setSettings((prev) => ({ ...prev, [field]: value }));
    setSaved(null);
  }

  function saveSection(section: string) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    setSaved(section);
    setTimeout(() => setSaved(null), 3000);
  }

  return { settings, setField, saveSection, saved };
}
