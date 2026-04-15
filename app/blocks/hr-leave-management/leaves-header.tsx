import { useState } from 'react';
import classnames from 'classnames';
import style from './leaves-header.module.css';

export interface LeavesHeaderProps { className?: string; }

const TABS = ['Pending Approvals', 'Leave History'];

export function LeavesHeader({ className }: LeavesHeaderProps) {
  const [active, setActive] = useState('Pending Approvals');
  return (
    <div className={classnames(className)}>
      <div className={style.root}><div className={style.left}><h1>Leave Management</h1><p>Manage leave requests for your employees</p></div></div>
      <div className={style.tabs}>
        {TABS.map((t) => (
          <button key={t} className={classnames(style.tab, { [style.active]: active === t })} onClick={() => setActive(t)}>{t}</button>
        ))}
      </div>
    </div>
  );
}
