import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from './use-auth';
import { useTeams } from './use-teams';

export interface TeamFormData {
  name: string;
  code: string;
  hrId: string;
  hrName: string;
  branchId: string;
  branchName: string;
  description: string;
}

const INITIAL: TeamFormData = {
  name: '', code: '', hrId: '', hrName: '',
  branchId: '', branchName: '', description: '',
};

export function useCreateTeam() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addTeam } = useTeams(user?.companyId);
  const [form, setForm] = useState<TeamFormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof TeamFormData, string>>>({});
  const [loading, setLoading] = useState(false);

  function setField(field: keyof TeamFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validate(): boolean {
    const errs: Partial<Record<keyof TeamFormData, string>> = {};
    if (!form.name.trim()) errs.name = 'Required';
    if (!form.code.trim()) errs.code = 'Required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    addTeam({
      id: `team_${Date.now()}`,
      name: form.name,
      code: form.code,
      hrName: form.hrName,
      branch: form.branchName,
      companyId: user?.companyId ?? '',
      createdAt: new Date().toISOString(),
    });
    navigate('/company-admin/teams', { replace: true });
    setLoading(false);
  }

  return { form, errors, loading, setField, handleSubmit };
}
