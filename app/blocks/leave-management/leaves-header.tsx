import { useState } from 'react';
import classnames from 'classnames';
import style from './leaves-header.module.css';

export interface LeavesHeaderProps { className?: string; onTabChange?: (tab: string) => void; }

const TABS = ['Leave Types', 'Pending Approvals', 'Leave History'];

export function LeavesHeader({ className, onTabChange }: LeavesHeaderProps) {
  const [active, setActive] = useState('Leave Types');
  return (
    <div className={classnames(className)}>
      <div className={style.root}>
        <div className={style.left}><h1>Leave Management</h1><p>Manage leave policies and requests</p></div>
      </div>
      <div className={style.tabs}>
        {TABS.map((t) => (
          <button key={t} className={classnames(style.tab, { [style.active]: active === t })} onClick={() => { setActive(t); onTabChange?.(t); }}>{t}</button>
        ))}
      </div>
    </div>
  );
}
