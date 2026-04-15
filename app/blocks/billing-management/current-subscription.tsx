import { ArrowUpDown } from 'lucide-react';
import classnames from 'classnames';
import style from './current-subscription.module.css';
import { useAuth } from '../../hooks/use-auth';

export interface CurrentSubscriptionProps { className?: string; }

export function CurrentSubscription({ className }: CurrentSubscriptionProps) {
  const { user } = useAuth();

  // Read subscription info stored at company creation time
  const subKey = user?.companyId ? `omnipayroll_subscription_${user.companyId}` : null;
  let plan = 'Basic Plan';
  let amount = '0';
  let status = 'active';
  let renewal = 'N/A';

  if (subKey) {
    try {
      const raw = localStorage.getItem(subKey);
      if (raw) {
        const sub = JSON.parse(raw);
        plan = sub.plan ?? plan;
        amount = sub.amount ?? amount;
        status = sub.status ?? status;
        renewal = sub.renewal ?? renewal;
      }
    } catch { /* ignore */ }
  }

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Current Subscription</h3>
      <div className={style.planCard}>
        <div>
          <div className={style.planName}>{plan}</div>
          <div className={style.planMeta}>Monthly billing &middot; &#8377;{amount}/month</div>
          <div className={style.renewal}>Renews: {renewal}</div>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-3)', flexDirection: 'column', alignItems: 'flex-end' }}>
          <span className={`badge ${status === 'active' ? 'badge-success' : 'badge-warning'}`}>{status}</span>
          <button className="btn btn-secondary btn-sm" type="button"><ArrowUpDown size={14} /> Upgrade / Downgrade</button>
        </div>
      </div>
    </div>
  );
}
