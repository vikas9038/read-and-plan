import { Link } from 'react-router';
import classnames from 'classnames';
import style from './billing-summary.module.css';
import { useAuth } from '../../hooks/use-auth';

export interface BillingSummaryProps { className?: string; }

export function BillingSummary({ className }: BillingSummaryProps) {
  const { user } = useAuth();
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h3 className={style.title}>Billing</h3>
        <Link to="/company-admin/billing" className="btn btn-secondary btn-sm">Manage</Link>
      </div>
      <div className={style.planCard}>
        <div className={style.planName}>{user?.companyName ?? 'Your Company'}</div>
        <div className={style.planMeta}>Contact your administrator for billing details.</div>
      </div>
    </div>
  );
}
