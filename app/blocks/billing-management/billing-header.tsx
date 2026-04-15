import { useState } from 'react';
import classnames from 'classnames';
import style from './billing-header.module.css';

export interface BillingHeaderProps { className?: string; onTabChange?: (t: string) => void; }

const TABS = ['Subscription', 'Invoices', 'Payments'];

export function BillingHeader({ className, onTabChange }: BillingHeaderProps) {
  const [active, setActive] = useState('Subscription');
  return (
    <div className={classnames(className)}>
      <div className={style.root}><div className={style.left}><h1>Billing Management</h1><p>Manage your subscription and billing</p></div></div>
      <div className={style.tabs}>
        {TABS.map((t) => (
          <button key={t} className={classnames(style.tab, { [style.active]: active === t })} onClick={() => { setActive(t); onTabChange?.(t); }}>{t}</button>
        ))}
      </div>
    </div>
  );
}
