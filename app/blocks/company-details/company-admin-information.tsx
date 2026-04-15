import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Edit } from 'lucide-react';
import classnames from 'classnames';
import style from './company-admin-information.module.css';
import type { Company } from '../../hooks/use-companies';

export interface CompanyAdminInformationProps {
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

export function CompanyAdminInformation({ className, companyId }: CompanyAdminInformationProps) {
  const [company, setCompany] = useState<Company | null>(null);

  useEffect(() => {
    if (companyId) setCompany(loadCompany(companyId));
  }, [companyId]);

  const initials = company?.adminName
    ? company.adminName.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  const statusClass = company?.adminStatus?.toLowerCase() === 'active' ? 'badge-success' : 'badge-neutral';

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h3 className={style.title}>Company Admin</h3>
        <Link to={`/super-admin/companies/${companyId}/edit`} className="btn btn-secondary btn-sm">
          <Edit size={14} /> Edit Admin
        </Link>
      </div>
      <div className={style.adminCard}>
        <div className={style.avatar}>{initials}</div>
        <div className={style.adminInfo}>
          <h4>{company?.adminName || 'No admin assigned'}</h4>
          <p>{company?.adminEmail || '—'}</p>
        </div>
      </div>
      <div className={style.fields}>
        <div className={style.field}>
          <span className={style.fieldLabel}>Phone</span>
          <span className={style.fieldValue}>{company?.adminMobile || '—'}</span>
        </div>
        <div className={style.field}>
          <span className={style.fieldLabel}>Status</span>
          <span className={`badge ${statusClass}`}>{company?.adminStatus || '—'}</span>
        </div>
      </div>
    </div>
  );
}
