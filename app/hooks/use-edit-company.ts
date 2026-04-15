import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import type { Company } from './use-companies';

const STORAGE_KEY = 'omnipayroll_companies';

function loadAll(): Company[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveAll(companies: Company[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(companies));
}

export function useEditCompany(companyId?: string) {
  const navigate = useNavigate();
  const [company, setCompany] = useState<Company | null>(null);
  const [form, setForm] = useState<Partial<Company>>({});
  const [adminPassword, setAdminPassword] = useState('');
  const [adminConfirm, setAdminConfirm] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!companyId) return;
    const all = loadAll();
    const found = all.find((c) => c.id === companyId) ?? null;
    setCompany(found);
    if (found) setForm({ ...found });
  }, [companyId]);

  function setField<K extends keyof Company>(field: K, value: Company[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
    setSaved(false);
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!form.companyName?.trim()) e.companyName = 'Company name is required';
    if (!form.companyEmail?.trim()) e.companyEmail = 'Email is required';
    if (!form.adminName?.trim()) e.adminName = 'Admin name is required';
    if (!form.adminEmail?.trim()) e.adminEmail = 'Admin email is required';
    if (adminPassword && adminPassword.length < 8) e.adminPassword = 'Password must be at least 8 characters';
    if (adminPassword && adminPassword !== adminConfirm) e.adminConfirm = 'Passwords do not match';
    return e;
  }

  function handleSave() {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    if (!companyId) return;
    setLoading(true);

    const all = loadAll();
    const idx = all.findIndex((c) => c.id === companyId);
    if (idx !== -1) {
      const updated: Company = { ...all[idx], ...form } as Company;
      // If a new password was provided, store it (plain text for demo; in production use hashed)
      if (adminPassword) {
        (updated as Company & { adminPassword?: string }).adminPassword = adminPassword;
      }
      all[idx] = updated;
      saveAll(all);
    }

    setLoading(false);
    setSaved(true);
    setAdminPassword('');
    setAdminConfirm('');
    setTimeout(() => {
      setSaved(false);
      navigate(`/super-admin/companies/${companyId}`);
    }, 1200);
  }

  return { company, form, setField, adminPassword, setAdminPassword, adminConfirm, setAdminConfirm, errors, saved, loading, handleSave };
}
