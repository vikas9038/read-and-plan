import { Link } from 'react-router';
import { Eye, Edit, Trash2 } from 'lucide-react';
import classnames from 'classnames';
import style from './companies-table.module.css';

export interface CompaniesTableProps {
  className?: string;
  search?: string;
  statusFilter?: string;
  planFilter?: string;
}

const STATUS_CLASS: Record<string, string> = {
  active: 'badge-success',
  inactive: 'badge-neutral',
  suspended: 'badge-error',
  trial: 'badge-warning',
};

export function CompaniesTable({ className, search, statusFilter, planFilter }: CompaniesTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Company</th>
              <th>Code</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Plan</th>
              <th>Employees</th>
              <th>Users</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={8} className={style.emptyState}>
                No companies yet. Click &ldquo;Create Company&rdquo; to add your first tenant.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={style.pagination}>
        <span className={style.paginationInfo}>Showing 0 of 0 companies</span>
      </div>
    </div>
  );
}
