import { Eye, RefreshCw, XCircle, ArrowUpDown } from 'lucide-react';
import classnames from 'classnames';
import style from './subscriptions-table.module.css';

export interface SubscriptionsTableProps {
  className?: string;
}

const SUBS = [
  { company: 'TechCorp Pvt Ltd', plan: 'Enterprise', start: '2025-01-01', renewal: '2026-01-01', status: 'active', cycle: 'Yearly' },
  { company: 'GlobalSoft Inc', plan: 'Professional', start: '2025-03-01', renewal: '2026-03-01', status: 'active', cycle: 'Yearly' },
  { company: 'Infra Solutions', plan: 'Starter', start: '2025-12-01', renewal: '2026-01-01', status: 'trial', cycle: 'Monthly' },
  { company: 'Apex Technologies', plan: 'Enterprise', start: '2024-06-01', renewal: '2025-06-01', status: 'expired', cycle: 'Yearly' },
  { company: 'Nexus Corp', plan: 'Starter', start: '2024-01-01', renewal: '2025-01-01', status: 'cancelled', cycle: 'Monthly' },
];

const STATUS_CLASS: Record<string, string> = {
  active: 'badge-success', trial: 'badge-warning', expired: 'badge-error', cancelled: 'badge-neutral',
};

export function SubscriptionsTable({ className }: SubscriptionsTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Company</th><th>Plan</th><th>Start Date</th><th>Renewal Date</th>
              <th>Status</th><th>Billing Cycle</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {SUBS.map((s, i) => (
              <tr key={i}>
                <td>{s.company}</td>
                <td>{s.plan}</td>
                <td>{s.start}</td>
                <td>{s.renewal}</td>
                <td><span className={`badge ${STATUS_CLASS[s.status]}`}>{s.status}</span></td>
                <td>{s.cycle}</td>
                <td style={{ display: 'flex', gap: '4px' }}>
                  <button className={style.actionBtn} title="View"><Eye /></button>
                  <button className={style.actionBtn} title="Upgrade/Downgrade"><ArrowUpDown /></button>
                  <button className={style.actionBtn} title="Renew"><RefreshCw /></button>
                  <button className={style.actionBtn} title="Cancel"><XCircle /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
