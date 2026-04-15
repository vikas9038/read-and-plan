import { Trash2 } from 'lucide-react';
import classnames from 'classnames';
import style from './plans-table.module.css';

export interface PlansTableProps {
  className?: string;
}

export function PlansTable({ className }: PlansTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Plan Name</th>
              <th>Code</th>
              <th>Type</th>
              <th>Monthly Price</th>
              <th>Yearly Price</th>
              <th>Max Employees</th>
              <th>Status</th>
              <th>Companies</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={9} className={style.emptyState}>
                No plans yet. Click &ldquo;Create Plan&rdquo; to add your first plan.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
