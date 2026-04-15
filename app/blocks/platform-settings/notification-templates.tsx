import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './notification-templates.module.css';

export interface NotificationTemplatesProps { className?: string; }

const TEMPLATES = [
  { name: 'Payroll Alert', default: 'Dear {name}, your payroll for {month} has been processed. Net salary: {amount}.' },
  { name: 'Payment Success', default: 'Payment of {amount} received successfully. Invoice: {invoice_no}.' },
  { name: 'Invoice Generated', default: 'Your invoice {invoice_no} for {amount} has been generated. Due date: {due_date}.' },
  { name: 'Renewal Reminder', default: 'Your subscription is renewing on {renewal_date}. Amount: {amount}.' },
];

export function NotificationTemplates({ className }: NotificationTemplatesProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Notification Templates</h3>
      <div className={style.grid}>
        {TEMPLATES.map((t) => (
          <div key={t.name} className={style.template}>
            <div className={style.templateHeader}>
              <span className={style.templateName}>{t.name}</span>
              <button className="btn btn-secondary btn-sm">Reset</button>
            </div>
            <textarea className={style.textarea} defaultValue={t.default} rows={3} />
          </div>
        ))}
      </div>
      <div className={style.saveBtn}><button className="btn btn-primary"><Save size={16} /> Save Templates</button></div>
    </div>
  );
}
