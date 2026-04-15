import { useState, useEffect } from 'react';

export interface Company {
  id: string;
  companyName: string;
  legalName: string;
  companyCode: string;
  registrationNumber: string;
  pan: string;
  tan: string;
  gstNumber: string;
  companyEmail: string;
  phone: string;
  website: string;
  subscriptionPlan: string;
  status: string;
  timezone: string;
  address: string;
  adminName: string;
  adminEmail: string;
  adminMobile: string;
  adminStatus: string;
  createdAt: string;
}

const STORAGE_KEY = 'omnipayroll_companies';

export function useCompanies() {
  const [companies, setCompanies] = useState<Company[]>([]);

  useEffect(() => {
    load();
  }, []);

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      setCompanies(raw ? JSON.parse(raw) : []);
    } catch {
      setCompanies([]);
    }
  }

  function deleteCompany(id: string) {
    const updated = companies.filter((c) => c.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setCompanies(updated);
  }

  return { companies, deleteCompany, reload: load };
}
