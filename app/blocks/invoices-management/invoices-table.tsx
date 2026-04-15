import { Eye, Download, CheckCircle, Trash2 } from 'lucide-react';
import classnames from 'classnames';
import style from './invoices-table.module.css';

export interface InvoicesTableProps { className?: string; }

export function InvoicesTable({ className }: InvoicesTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Invoice #</th>
              <th>Company</th>
              <th>Amount</th>
              <th>Tax</th>
              <th>Total</th>
              <th>Date</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={9} className={style.emptyState}>
                No invoices yet. Invoices are generated automatically when companies subscribe.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
