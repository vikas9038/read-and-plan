import { AlertTriangle, XCircle } from 'lucide-react';
import classnames from 'classnames';
import style from './reset-warning-section.module.css';

export interface ResetWarningSectionProps { className?: string; }

const ITEMS = [
  'All companies and their data will be permanently deleted',
  'All users (Company Admins, HR, Accountants, Employees) will be removed',
  'All payroll data, payslips, and financial records will be erased',
  'All subscriptions, invoices, and payment records will be deleted',
  'All audit logs and activity history will be cleared',
  'The system will reset to its initial state',
  'The Super Admin signup page will become accessible again',
];

export function ResetWarningSection({ className }: ResetWarningSectionProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <AlertTriangle />
        <h2 className={style.title}>DANGER: Factory Reset</h2>
      </div>
      <div className={style.body}>
        <p>This action is <strong>IRREVERSIBLE</strong>. Performing a factory reset will permanently delete ALL data from the system. The following will be removed:</p>
        <div className={style.list}>
          {ITEMS.map((item) => (
            <div key={item} className={style.listItem}><XCircle />{item}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
