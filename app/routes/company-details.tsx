import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { CompanyInformation } from '../blocks/company-details/company-information';
import { CompanyAdminInformation } from '../blocks/company-details/company-admin-information';
import { SubscriptionAndBilling } from '../blocks/company-details/subscription-and-billing';
import { UserStatistics } from '../blocks/company-details/user-statistics';
import { CompanyActions } from '../blocks/company-details/company-actions';
import type { Company } from '../hooks/use-companies';
import styles from './company-details.module.css';

function loadCompany(id: string): Company | null {
  try {
    const raw = localStorage.getItem('omnipayroll_companies');
    const all: Company[] = raw ? JSON.parse(raw) : [];
    return all.find((c) => c.id === id) ?? null;
  } catch {
    return null;
  }
}

export default function CompanyDetails() {
  const { companyId } = useParams();
  const [company, setCompany] = useState<Company | null>(null);

  useEffect(() => {
    if (companyId) setCompany(loadCompany(companyId));
  }, [companyId]);

  const statusClass = company?.status?.toLowerCase() === 'active' ? 'badge-success' : 'badge-neutral';

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div>
          <h1>{company?.companyName || 'Company Details'}</h1>
          <p>Company details and management</p>
        </div>
        {company && <span className={`badge ${statusClass}`}>{company.status}</span>}
      </div>
      <div className={styles.layout}>
        <div className={styles.main}>
          <CompanyInformation companyId={companyId} />
          <CompanyAdminInformation companyId={companyId} />
          <SubscriptionAndBilling companyId={companyId} />
        </div>
        <div className={styles.side}>
          <UserStatistics companyId={companyId} />
          <CompanyActions companyId={companyId} />
        </div>
      </div>
    </div>
  );
}
