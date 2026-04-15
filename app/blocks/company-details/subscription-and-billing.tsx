import { useEffect, useState } from 'react';
import classnames from 'classnames';
import style from './subscription-and-billing.module.css';
import type { Company } from '../../hooks/use-companies';

export interface SubscriptionAndBillingProps {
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

export function SubscriptionAndBilling({ className, companyId }: SubscriptionAndBillingProps) {
  const [company, setCompany] = useState<Company | null>(null);

  useEffect(() => {
    if (companyId) setCompany(loadCompany(companyId));
  }, [companyId]);

  const plan = company?.subscriptionPlan || 'No plan assigned';
  const statusClass = company?.status?.toLowerCase() === 'active' ? 'badge-success' : 'badge-neutral';

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Subscription &amp; Billing</h3>
      <div className={style.planCard}>
        <div>
          <div className={style.planName}>{plan}</div>
          <div className={style.planMeta}>Current subscription plan</div>
        </div>
        <span className={`badge ${statusClass}`}>{company?.status || '—'}</span>
      </div>
      <div className={style.fields}>
        <div className={style.field}>
          <span className={style.fieldLabel}>Company Email</span>
          <span className={style.fieldValue}>{company?.companyEmail || '—'}</span>
        </div>
        <div className={style.field}>
          <span className={style.fieldLabel}>GST Number</span>
          <span className={style.fieldValue}>{company?.gstNumber || '—'}</span>
        </div>
        <div className={style.field}>
          <span className={style.fieldLabel}>Address</span>
          <span className={style.fieldValue}>{company?.address || '—'}</span>
        </div>
        <div className={style.field}>
          <span className={style.fieldLabel}>Created At</span>
          <span className={style.fieldValue}>
            {company?.createdAt ? new Date(company.createdAt).toLocaleDateString() : '—'}
          </span>
        </div>
      </div>
    </div>
  );
}
