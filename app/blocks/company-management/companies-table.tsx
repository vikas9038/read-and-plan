import { useState } from 'react';
import { Link } from 'react-router';
import { Eye, Edit, Trash2 } from 'lucide-react';
import classnames from 'classnames';
import style from './companies-table.module.css';
import { useCompanies } from '../../hooks/use-companies';

export interface CompaniesTableProps {
  className?: string;
  search?: string;
  statusFilter?: string;
  planFilter?: string;
}

const STATUS_CLASS: Record<string, string> = {
  Active: 'badge-success',
  Inactive: 'badge-neutral',
  Suspended: 'badge-error',
  Trial: 'badge-warning',
};

export function CompaniesTable({ className, search, statusFilter, planFilter }: CompaniesTableProps) {
  const { companies, deleteCompany } = useCompanies();
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const filtered = companies.filter((c) => {
    if (search) {
      const q = search.toLowerCase();
      if (
        !c.companyName.toLowerCase().includes(q) &&
        !c.companyEmail.toLowerCase().includes(q) &&
        !c.companyCode.toLowerCase().includes(q)
      ) return false;
    }
    if (statusFilter && statusFilter !== 'all' && c.status.toLowerCase() !== statusFilter.toLowerCase()) return false;
    if (planFilter && planFilter !== 'all' && c.subscriptionPlan.toLowerCase() !== planFilter.toLowerCase()) return false;
    return true;
  });

  function handleDelete(id: string) {
    if (confirmDelete === id) {
      deleteCompany(id);
      setConfirmDelete(null);
    } else {
      setConfirmDelete(id);
    }
  }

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
              <th>Admin</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className={style.emptyState}>
                  No companies yet. Click &ldquo;Create Company&rdquo; to add your first tenant.
                </td>
              </tr>
            ) : (
              filtered.map((company) => (
                <tr key={company.id}>
                  <td>
                    <div className={style.companyName}>{company.companyName}</div>
                    <div className={style.companyEmail}>{company.companyEmail}</div>
                  </td>
                  <td>{company.companyCode}</td>
                  <td>{company.phone}</td>
                  <td>
                    <span className={`badge ${STATUS_CLASS[company.status] ?? 'badge-neutral'}`}>
                      {company.status}
                    </span>
                  </td>
                  <td>{company.subscriptionPlan}</td>
                  <td>
                    <div className={style.companyName}>{company.adminName}</div>
                    <div className={style.companyEmail}>{company.adminEmail}</div>
                  </td>
                  <td>
                    <div className={style.actions}>
                      <Link
                        to={`/super-admin/companies/${company.id}`}
                        className={style.actionBtn}
                        title="View"
                      >
                        <Eye />
                      </Link>
                      <Link
                        to={`/super-admin/companies/${company.id}/edit`}
                        className={style.actionBtn}
                        title="Edit"
                      >
                        <Edit />
                      </Link>
                      <button
                        className={classnames(style.actionBtn, style.actionBtnDanger)}
                        title={confirmDelete === company.id ? 'Click again to confirm' : 'Delete'}
                        onClick={() => handleDelete(company.id)}
                      >
                        <Trash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className={style.pagination}>
        <span className={style.paginationInfo}>Showing {filtered.length} of {companies.length} companies</span>
      </div>
    </div>
  );
}
