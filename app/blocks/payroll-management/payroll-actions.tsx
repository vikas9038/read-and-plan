import { CheckCircle, Lock, History } from 'lucide-react';
import classnames from 'classnames';
import style from './payroll-actions.module.css';
import { usePayroll } from '../../hooks/use-payroll';
import { useAuth } from '../../hooks/use-auth';

export interface PayrollActionsProps { className?: string; }

export function PayrollActions({ className }: PayrollActionsProps) {
  const { user } = useAuth();
  const month = new Date().toISOString().slice(0, 7);
  const { approveAll } = usePayroll(user?.companyId, month);

  return (
    <div className={classnames(style.root, className)}>
      <button className="btn btn-primary" onClick={approveAll} type="button">
        <CheckCircle size={16} /> Approve All
      </button>
      <button className="btn btn-secondary" type="button">
        <Lock size={16} /> Finalize &amp; Lock
      </button>
      <button className="btn btn-secondary" type="button">
        <History size={16} /> View History
      </button>
    </div>
  );
}
