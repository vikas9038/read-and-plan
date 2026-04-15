import { useState } from 'react';
import classnames from 'classnames';
import style from './reports-header.module.css';

export interface ReportsHeaderProps { className?: string; onTypeChange?: (t: string) => void; }

const TYPES = ['Payroll', 'Invoice', 'Payment', 'Financial'];

export function ReportsHeader({ className, onTypeChange }: ReportsHeaderProps) {
  const [active, setActive] = useState('Payroll');
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.left}><h1>Reports</h1><p>Financial and payroll reports</p></div>
      <div style={{ width: '100%' }}>
        <div className={style.tabs}>
          {TYPES.map((t) => (
            <button key={t} className={classnames(style.tab, { [style.active]: active === t })} onClick={() => { setActive(t); onTypeChange?.(t); }}>{t}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
