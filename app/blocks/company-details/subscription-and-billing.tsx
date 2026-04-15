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
          <div className={style.planName}>No plan assigned</div>
          <div className={style.planMeta}>—</div>
        </div>
        <span className="badge badge-neutral">—</span>
      </div>
      <div className={style.fields}>
        <div className={style.field}><span className={style.fieldLabel}>Renewal Date</span><span className={style.fieldValue}>—</span></div>
        <div className={style.field}><span className={style.fieldLabel}>Monthly Price</span><span className={style.fieldValue}>—</span></div>
        <div className={style.field}><span className={style.fieldLabel}>Last Payment</span><span className={style.fieldValue}>—</span></div>
        <div className={style.field}><span className={style.fieldLabel}>Payment Status</span><span className="badge badge-neutral">—</span></div>
      </div>
    </div>
  );
}
