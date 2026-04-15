import { ArrowUpDown } from 'lucide-react';
import classnames from 'classnames';
import style from './current-subscription.module.css';

export interface CurrentSubscriptionProps { className?: string; }

export function CurrentSubscription({ className }: CurrentSubscriptionProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Current Subscription</h3>
      <div className={style.planCard}>
        <div>
          <div className={style.planName}>Enterprise Plan</div>
          <div className={style.planMeta}>Monthly billing · ₹29,999/month</div>
          <div className={style.renewal}>Renews: January 31, 2026</div>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-3)', flexDirection: 'column', alignItems: 'flex-end' }}>
          <span className="badge badge-success">Active</span>
          <button className="btn btn-secondary btn-sm"><ArrowUpDown size={14} /> Upgrade / Downgrade</button>
        </div>
      </div>
    </div>
  );
}
