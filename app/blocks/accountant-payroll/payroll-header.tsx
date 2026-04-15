import { Zap, Eye, CheckCircle, Lock } from 'lucide-react';
import classnames from 'classnames';
import style from './payroll-header.module.css';

export interface PayrollHeaderProps { className?: string; }

export function PayrollHeader({ className }: PayrollHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}>
        <div className={style.left}><h1>Payroll</h1><p>Process and manage company payroll</p></div>
        <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
          <button className="btn btn-primary"><Zap size={16} /> Generate</button>
          <button className="btn btn-secondary"><Eye size={16} /> Preview</button>
          <button className="btn btn-secondary"><CheckCircle size={16} /> Approve</button>
          <button className="btn btn-secondary"><Lock size={16} /> Finalize</button>
        </div>
      </div>
      <div className={style.controls}>
        <select className="filter-select"><option>December 2025</option><option>November 2025</option></select>
      </div>
    </div>
  );
}
