import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from './use-auth';

export interface EmployeeFormData {
  // Personal
  name: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  address: string;
  // Employment
  code: string;
  joining: string;
  dept: string;
  designation: string;
  manager: string;
  branch: string;
  team: string;
  workType: string;
  employmentType: string;
  status: string;
  // Salary
  monthlyCTC: string;
  basicSalary: string;
  hra: string;
  allowances: string;
  pf: string;
  esi: string;
  professionalTax: string;
  tds: string;
  // Bank
  accountHolder: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  // Tax
  pan: string;
  aadhaar: string;
  tdsApplicable: string;
  // Emergency
  emergencyContact: string;
  emergencyRelation: string;
  emergencyPhone: string;
  emergencyEmail: string;
}

const INITIAL: EmployeeFormData = {
  name: '', email: '', phone: '', dob: '', gender: 'Male',
  city: '', state: '', country: '', pincode: '', address: '',
  code: '', joining: '', dept: '', designation: '', manager: '',
  branch: '', team: '', workType: 'Onsite', employmentType: 'Permanent', status: 'active',
  monthlyCTC: '', basicSalary: '', hra: '', allowances: '',
  pf: '', esi: '', professionalTax: '', tds: '',
  accountHolder: '', accountNumber: '', ifscCode: '', bankName: '',
  pan: '', aadhaar: '', tdsApplicable: '',
  emergencyContact: '', emergencyRelation: '', emergencyPhone: '', emergencyEmail: '',
};

export function useCreateEmployee() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [form, setForm] = useState<EmployeeFormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof EmployeeFormData, string>>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  function setField(field: keyof EmployeeFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validate(): boolean {
    const errs: Partial<Record<keyof EmployeeFormData, string>> = {};
    if (!form.name.trim()) errs.name = 'Required';
    if (!form.email.trim()) errs.email = 'Required';
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) errs.email = 'Invalid email';
    if (!form.phone.trim()) errs.phone = 'Required';
    if (!form.code.trim()) errs.code = 'Required';
    if (!form.joining.trim()) errs.joining = 'Required';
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
      const existing = JSON.parse(localStorage.getItem('omnipayroll_employees') ?? '[]');
      existing.push({
        id: `emp_${Date.now()}`,
        companyId,
        createdAt: new Date().toISOString(),
        ...form,
      });
      localStorage.setItem('omnipayroll_employees', JSON.stringify(existing));
      navigate('/company-admin/employees', { replace: true });
    } catch {
      setSubmitError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return { form, errors, loading, submitError, setField, handleSubmit };
}
