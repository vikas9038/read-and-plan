import { Eye, RefreshCw, XCircle, ArrowUpDown } from 'lucide-react';
import classnames from 'classnames';
import style from './subscriptions-table.module.css';

export interface SubscriptionsTableProps {
  className?: string;
}

export function SubscriptionsTable({ className }: SubscriptionsTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Company</th>
              <th>Plan</th>
              <th>Start Date</th>
              <th>Renewal Date</th>
              <th>Status</th>
              <th>Billing Cycle</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={7} className={style.emptyState}>
                No subscriptions yet. Subscriptions will appear once companies are assigned a plan.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
