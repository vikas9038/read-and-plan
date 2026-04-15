import { CheckCircle, Lock, Unlock, History } from 'lucide-react';
import classnames from 'classnames';
import style from './payroll-actions.module.css';

export interface PayrollActionsProps { className?: string; }

export function PayrollActions({ className }: PayrollActionsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <button className="btn btn-primary"><CheckCircle size={16} /> Approve Payroll</button>
      <button className="btn btn-secondary"><Lock size={16} /> Finalize & Lock</button>
      <button className="btn btn-secondary"><Unlock size={16} /> Reopen</button>
      <button className="btn btn-secondary"><History size={16} /> View History</button>
    </div>
  );
}
