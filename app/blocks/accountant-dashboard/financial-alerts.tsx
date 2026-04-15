import { AlertTriangle, AlertCircle } from 'lucide-react';
import classnames from 'classnames';
import style from './financial-alerts.module.css';

export interface FinancialAlertsProps { className?: string; }

const ALERTS = [
  { type: 'error', icon: AlertTriangle, text: '4 overdue invoices', sub: 'Total ₹1.2L pending' },
  { type: 'warning', icon: AlertCircle, text: '2 failed payments', sub: 'Retry required' },
  { type: 'warning', icon: AlertCircle, text: 'Payroll pending approval', sub: 'December 2025' },
];

const STYLES: Record<string, { bg: string; color: string }> = {
  error: { bg: 'var(--color-error-bg)', color: 'var(--color-error)' },
  warning: { bg: 'var(--color-warning-bg)', color: 'var(--color-warning)' },
};

export function FinancialAlerts({ className }: FinancialAlertsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Financial Alerts</h3>
      <div className={style.list}>
        {ALERTS.map((a, i) => (
          <div key={i} className={style.alert} style={{ background: STYLES[a.type].bg }}>
            <a.icon style={{ color: STYLES[a.type].color }} />
            <div>
              <div className={style.alertText} style={{ color: STYLES[a.type].color }}>{a.text}</div>
              <div className={style.alertSub} style={{ color: STYLES[a.type].color }}>{a.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
