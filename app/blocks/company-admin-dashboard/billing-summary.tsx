import { Link } from 'react-router';
import classnames from 'classnames';
import style from './billing-summary.module.css';

export interface BillingSummaryProps { className?: string; }

export function BillingSummary({ className }: BillingSummaryProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h3 className={style.title}>Billing</h3>
        <Link to="/company-admin/billing" className="btn btn-secondary btn-sm">Manage</Link>
      </div>
      <div className={style.planCard}>
        <div className={style.planName}>Enterprise Plan</div>
        <div className={style.planMeta}>Monthly · ₹29,999/month</div>
        <div className={style.renewal}>Renews on: January 31, 2026</div>
      </div>
    </div>
  );
}
