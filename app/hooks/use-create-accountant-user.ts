import { useState } from 'react';
import { useNavigate } from 'react-router';
import { registerDynamicUser } from '../data/users';
import { useAuth } from './use-auth';

export interface AccountantUserFormData {
  name: string;
  email: string;
  userId: string;
  phone: string;
  password: string;
  confirmPassword: string;
  status: string;
}

const INITIAL: AccountantUserFormData = {
  name: '',
  email: '',
  userId: '',
  phone: '',
  password: '',
  confirmPassword: '',
  status: 'active',
};

export function useCreateAccountantUser() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [form, setForm] = useState<AccountantUserFormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof AccountantUserFormData, string>>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  function setField(field: keyof AccountantUserFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validate(): boolean {
    const errs: Partial<Record<keyof AccountantUserFormData, string>> = {};
    if (!form.name.trim()) errs.name = 'Required';
    if (!form.email.trim()) errs.email = 'Required';
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) errs.email = 'Invalid email';
    if (!form.password) errs.password = 'Required';
    else if (form.password.length < 8) errs.password = 'Minimum 8 characters';
    if (form.confirmPassword !== form.password) errs.confirmPassword = 'Passwords do not match';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setLoading(true);
    try {
      const companyId = user?.companyId ?? '';
      const { error } = await registerDynamicUser({
        name: form.name,
        email: form.email,
        password: form.password,
        role: 'accountant',
        companyId,
        companyName: user?.companyName,
      });

      if (error) {
        setSubmitError(error);
        setLoading(false);
        return;
      }

      // Persist to localStorage
      const existing = JSON.parse(localStorage.getItem('omnipayroll_accountant_users') ?? '[]');
      existing.push({
        id: `acc_${Date.now()}`,
        name: form.name,
        email: form.email,
        userId: form.userId || form.email.split('@')[0],
        phone: form.phone,
        status: form.status,
        companyId,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('omnipayroll_accountant_users', JSON.stringify(existing));

      navigate('/company-admin/accountants', { replace: true });
    } catch {
      setSubmitError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return { form, errors, loading, submitError, setField, handleSubmit };
}
