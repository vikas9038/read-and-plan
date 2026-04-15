import { useState } from 'react';
import { useNavigate } from 'react-router';
import { registerDynamicUser } from '../data/users';

export interface CompanyFormData {
  // Company details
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
  // Admin account
  adminName: string;
  adminUserId: string;
  adminEmail: string;
  adminMobile: string;
  adminPassword: string;
  adminConfirmPassword: string;
  adminStatus: string;
}

const INITIAL: CompanyFormData = {
  companyName: '',
  legalName: '',
  companyCode: '',
  registrationNumber: '',
  pan: '',
  tan: '',
  gstNumber: '',
  companyEmail: '',
  phone: '',
  website: '',
  subscriptionPlan: 'Starter',
  status: 'Active',
  timezone: 'Asia/Kolkata (IST)',
  address: '',
  adminName: '',
  adminUserId: '',
  adminEmail: '',
  adminMobile: '',
  adminPassword: '',
  adminConfirmPassword: '',
  adminStatus: 'Active',
};

export function useCreateCompany() {
  const navigate = useNavigate();
  const [form, setForm] = useState<CompanyFormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof CompanyFormData, string>>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  function setField(field: keyof CompanyFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validate(): boolean {
    const errs: Partial<Record<keyof CompanyFormData, string>> = {};
    if (!form.companyName.trim()) errs.companyName = 'Required';
    if (!form.legalName.trim()) errs.legalName = 'Required';
    if (!form.companyCode.trim()) errs.companyCode = 'Required';
    if (!form.companyEmail.trim()) errs.companyEmail = 'Required';
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.companyEmail)) errs.companyEmail = 'Invalid email';
    if (!form.phone.trim()) errs.phone = 'Required';
    if (!form.adminName.trim()) errs.adminName = 'Required';
    if (!form.adminEmail.trim()) errs.adminEmail = 'Required';
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.adminEmail)) errs.adminEmail = 'Invalid email';
    if (!form.adminPassword) errs.adminPassword = 'Required';
    else if (form.adminPassword.length < 8) errs.adminPassword = 'Minimum 8 characters';
    if (form.adminConfirmPassword !== form.adminPassword) errs.adminConfirmPassword = 'Passwords do not match';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setLoading(true);
    try {
      // Generate a company ID
      const companyId = `company_${Date.now()}`;

      // Register the company-admin user in Supabase Auth
      const { error } = await registerDynamicUser({
        name: form.adminName,
        email: form.adminEmail,
        password: form.adminPassword,
        role: 'company-admin',
        companyId,
        companyName: form.companyName,
      });

      if (error) {
        setSubmitError(error);
        setLoading(false);
        return;
      }

      // Persist company record in localStorage so it appears in the companies list
      const existing = JSON.parse(localStorage.getItem('omnipayroll_companies') ?? '[]');
      existing.push({
        id: companyId,
        companyName: form.companyName,
        legalName: form.legalName,
        companyCode: form.companyCode,
        registrationNumber: form.registrationNumber,
        pan: form.pan,
        tan: form.tan,
        gstNumber: form.gstNumber,
        companyEmail: form.companyEmail,
        phone: form.phone,
        website: form.website,
        subscriptionPlan: form.subscriptionPlan,
        status: form.status,
        timezone: form.timezone,
        address: form.address,
        adminName: form.adminName,
        adminEmail: form.adminEmail,
        adminMobile: form.adminMobile,
        adminStatus: form.adminStatus,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('omnipayroll_companies', JSON.stringify(existing));

      navigate('/super-admin/companies', { replace: true });
    } catch (err) {
      setSubmitError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return { form, errors, loading, submitError, setField, handleSubmit };
}
