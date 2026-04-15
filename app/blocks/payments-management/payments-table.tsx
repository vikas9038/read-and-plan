import { Eye, RefreshCw } from 'lucide-react';
import classnames from 'classnames';
import style from './payments-table.module.css';

export interface PaymentsTableProps { className?: string; }

export function PaymentsTable({ className }: PaymentsTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Payment ID</th>
              <th>Company</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
              <th>Method</th>
              <th>Transaction ID</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={8} className={style.emptyState}>
                No payments recorded yet.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
