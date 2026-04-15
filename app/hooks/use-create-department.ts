import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from './use-auth';
import { useDepartments } from './use-departments';

export interface DepartmentFormData {
  name: string;
  code: string;
  description: string;
}

const INITIAL: DepartmentFormData = { name: '', code: '', description: '' };

export function useCreateDepartment() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addDepartment } = useDepartments(user?.companyId);
  const [form, setForm] = useState<DepartmentFormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof DepartmentFormData, string>>>({});
  const [loading, setLoading] = useState(false);

  function setField(field: keyof DepartmentFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validate(): boolean {
    const errs: Partial<Record<keyof DepartmentFormData, string>> = {};
    if (!form.name.trim()) errs.name = 'Required';
    if (!form.code.trim()) errs.code = 'Required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    addDepartment({
      id: `dept_${Date.now()}`,
      name: form.name,
      code: form.code,
      description: form.description,
      companyId: user?.companyId ?? '',
      createdAt: new Date().toISOString(),
    });
    navigate('/company-admin/departments', { replace: true });
    setLoading(false);
  }

  return { form, errors, loading, setField, handleSubmit };
}
