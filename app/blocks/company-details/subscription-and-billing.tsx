import classnames from 'classnames';
import style from './subscription-and-billing.module.css';

export interface SubscriptionAndBillingProps {
  className?: string;
  companyId?: string;
}

export function SubscriptionAndBilling({ className, companyId }: SubscriptionAndBillingProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Subscription & Billing</h3>
      <div className={style.planCard}>
        <div>
          <div className={style.planName}>Enterprise Plan</div>
          <div className={style.planMeta}>Monthly billing &middot; Auto-renewal enabled</div>
        </div>
        <span className="badge badge-success">Active</span>
      </div>
      <div className={style.fields}>
        <div className={style.field}><span className={style.fieldLabel}>Renewal Date</span><span className={style.fieldValue}>Jan 31, 2026</span></div>
        <div className={style.field}><span className={style.fieldLabel}>Monthly Price</span><span className={style.fieldValue}>₹29,999</span></div>
        <div className={style.field}><span className={style.fieldLabel}>Last Payment</span><span className={style.fieldValue}>Dec 31, 2025</span></div>
        <div className={style.field}><span className={style.fieldLabel}>Payment Status</span><span className="badge badge-success">Paid</span></div>
      </div>
    </div>
  );
}
