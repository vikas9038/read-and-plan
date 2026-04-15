import { Link } from 'react-router';
import { Eye, Edit, Trash2, PauseCircle, PlayCircle } from 'lucide-react';
import classnames from 'classnames';
import style from './companies-table.module.css';

export interface CompaniesTableProps {
  className?: string;
  search?: string;
}

const COMPANIES = [
  { id: '1', name: 'TechCorp Pvt Ltd', code: 'TECH001', email: 'admin@techcorp.com', phone: '+91 9876543210', status: 'active', plan: 'Enterprise', employees: 250, users: 12 },
  { id: '2', name: 'GlobalSoft Inc', code: 'GLOB002', email: 'admin@globalsoft.com', phone: '+91 9876543211', status: 'active', plan: 'Professional', employees: 120, users: 8 },
  { id: '3', name: 'Infra Solutions', code: 'INFR003', email: 'admin@infrasol.com', phone: '+91 9876543212', status: 'trial', plan: 'Starter', employees: 45, users: 4 },
  { id: '4', name: 'DataTech Systems', code: 'DATA004', email: 'admin@datatech.com', phone: '+91 9876543213', status: 'suspended', plan: 'Professional', employees: 80, users: 6 },
  { id: '5', name: 'Apex Technologies', code: 'APEX005', email: 'admin@apex.com', phone: '+91 9876543214', status: 'active', plan: 'Enterprise', employees: 400, users: 18 },
  { id: '6', name: 'Nexus Corp', code: 'NEXU006', email: 'admin@nexus.com', phone: '+91 9876543215', status: 'inactive', plan: 'Starter', employees: 30, users: 3 },
];

const STATUS_CLASS: Record<string, string> = {
  active: 'badge-success',
  inactive: 'badge-neutral',
  suspended: 'badge-error',
  trial: 'badge-warning',
};

export function CompaniesTable({ className, search }: CompaniesTableProps) {
  const filtered = search
    ? COMPANIES.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.email.toLowerCase().includes(search.toLowerCase()) ||
          c.code.toLowerCase().includes(search.toLowerCase())
      )
    : COMPANIES;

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
            {filtered.map((c) => (
              <tr key={c.id}>
                <td>
                  <div className={style.companyName}>{c.name}</div>
                  <div className={style.companyEmail}>{c.email}</div>
                </td>
                <td>{c.code}</td>
                <td>{c.phone}</td>
                <td>
                  <span className={`badge ${STATUS_CLASS[c.status]}`}>{c.status}</span>
                </td>
                <td>{c.plan}</td>
                <td>{c.employees}</td>
                <td>{c.users}</td>
                <td>
                  <div className={style.actions}>
                    <Link to={`/super-admin/companies/${c.id}`} className={style.actionBtn} title="View">
                      <Eye />
                    </Link>
                    <Link to={`/super-admin/companies/${c.id}/edit`} className={style.actionBtn} title="Edit">
                      <Edit />
                    </Link>
                    {c.status === 'active' ? (
                      <button className={style.actionBtn} title="Suspend">
                        <PauseCircle />
                      </button>
                    ) : (
                      <button className={style.actionBtn} title="Activate">
                        <PlayCircle />
                      </button>
                    )}
                    <button className={classnames(style.actionBtn, style.actionBtnDanger)} title="Delete">
                      <Trash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={style.pagination}>
        <span className={style.paginationInfo}>Showing 1–{filtered.length} of {filtered.length} companies</span>
        <div className={style.paginationBtns}>
          <button className={classnames(style.pageBtn, style.active)}>1</button>
          <button className={style.pageBtn}>2</button>
          <button className={style.pageBtn}>3</button>
        </div>
      </div>
    </div>
  );
}
