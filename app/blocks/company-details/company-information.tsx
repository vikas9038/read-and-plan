import { useEffect, useState } from 'react';
import classnames from 'classnames';
import style from './company-information.module.css';
import type { Company } from '../../hooks/use-companies';

export interface CompanyInformationProps {
  className?: string;
  companyId?: string;
}

function loadCompany(id: string): Company | null {
  try {
    const raw = localStorage.getItem('omnipayroll_companies');
    const all: Company[] = raw ? JSON.parse(raw) : [];
    return all.find((c) => c.id === id) ?? null;
  } catch {
    return null;
  }
}

export function CompanyInformation({ className, companyId }: CompanyInformationProps) {
  const [company, setCompany] = useState<Company | null>(null);

  useEffect(() => {
    if (companyId) setCompany(loadCompany(companyId));
  }, [companyId]);

  const v = (val?: string) => val || '—';

  const fields = [
    { label: 'Company Name', value: v(company?.companyName) },
    { label: 'Legal Name', value: v(company?.legalName) },
    { label: 'Company Code', value: v(company?.companyCode) },
    { label: 'Registration', value: v(company?.registrationNumber) },
    { label: 'PAN', value: v(company?.pan) },
    { label: 'TAN', value: v(company?.tan) },
    { label: 'GST', value: v(company?.gstNumber) },
    { label: 'Email', value: v(company?.companyEmail) },
    { label: 'Phone', value: v(company?.phone) },
    { label: 'Website', value: v(company?.website) },
    { label: 'Timezone', value: v(company?.timezone) },
    { label: 'Address', value: v(company?.address) },
  ];

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Company Information</h3>
      <div className={style.grid}>
        {fields.map((f) => (
          <div key={f.label} className={style.field}>
            <span className={style.fieldLabel}>{f.label}</span>
            <span className={style.fieldValue}>{f.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
