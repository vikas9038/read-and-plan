import { useState } from 'react';
import { useNavigate } from 'react-router';
import { registerDynamicUser } from '../data/users';
import { useAuth } from './use-auth';

export interface HrUserFormData {
  name: string;
  email: string;
  userId: string;
  phone: string;
  password: string;
  confirmPassword: string;
  assignedTo: string;
  status: string;
}

const INITIAL: HrUserFormData = {
  name: '',
  email: '',
  userId: '',
  phone: '',
  password: '',
  confirmPassword: '',
  assignedTo: '',
  status: 'active',
};

export function useCreateHrUser() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [form, setForm] = useState<HrUserFormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof HrUserFormData, string>>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  function setField(field: keyof HrUserFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validate(): boolean {
    const errs: Partial<Record<keyof HrUserFormData, string>> = {};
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
        role: 'hr',
        companyId,
        companyName: user?.companyName,
      });

      if (error) {
        setSubmitError(error);
        setLoading(false);
        return;
      }

      // Persist to localStorage
      const existing = JSON.parse(localStorage.getItem('omnipayroll_hr_users') ?? '[]');
      existing.push({
        id: `hr_${Date.now()}`,
        name: form.name,
        email: form.email,
        userId: form.userId || form.email.split('@')[0],
        phone: form.phone,
        status: form.status,
        assignedTo: form.assignedTo,
        companyId,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('omnipayroll_hr_users', JSON.stringify(existing));

      navigate('/company-admin/hr', { replace: true });
    } catch {
      setSubmitError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return { form, errors, loading, submitError, setField, handleSubmit };
}
