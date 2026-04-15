import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from './use-auth';
import { useBranches } from './use-branches';

export interface BranchFormData {
  name: string;
  code: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  phone: string;
}

const INITIAL: BranchFormData = {
  name: '', code: '', address1: '', address2: '',
  city: '', state: '', country: '', pincode: '', phone: '',
};

export function useCreateBranch() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addBranch } = useBranches(user?.companyId);
  const [form, setForm] = useState<BranchFormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof BranchFormData, string>>>({});
  const [loading, setLoading] = useState(false);

  function setField(field: keyof BranchFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validate(): boolean {
    const errs: Partial<Record<keyof BranchFormData, string>> = {};
    if (!form.name.trim()) errs.name = 'Required';
    if (!form.code.trim()) errs.code = 'Required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const location = [form.city, form.state, form.country].filter(Boolean).join(', ');
    const address = [form.address1, form.address2].filter(Boolean).join(', ');
    addBranch({
      id: `branch_${Date.now()}`,
      name: form.name,
      code: form.code,
      location,
      address,
      companyId: user?.companyId ?? '',
      createdAt: new Date().toISOString(),
    });
    navigate('/company-admin/branches', { replace: true });
    setLoading(false);
  }

  return { form, errors, loading, setField, handleSubmit };
}
