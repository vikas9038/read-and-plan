import { Link } from 'react-router';
import { Eye, Trash2, Folder } from 'lucide-react';
import classnames from 'classnames';
import style from './employees-table.module.css';
import { useEmployees } from '../../hooks/use-employees';
import { useAuth } from '../../hooks/use-auth';

export interface EmployeesTableProps { className?: string; }

export function EmployeesTable({ className }: EmployeesTableProps) {
  const { user } = useAuth();
  const { employees, removeEmployee } = useEmployees(user?.companyId);

  if (employees.length === 0) {
    return (
      <div className={classnames(style.root, className)}>
        <div className={style.empty}>No employees yet. Create your first employee to get started.</div>
      </div>
    );
  }

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr><th>Employee</th><th>Code</th><th>Phone</th><th>Department</th><th>Designation</th><th>Joining Date</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {employees.map((e) => (
              <tr key={e.id}>
                <td><div className={style.name}>{e.name}</div><div className={style.email}>{e.email}</div></td>
                <td>{e.code}</td>
                <td>{e.phone || '—'}</td>
                <td>{e.dept || '—'}</td>
                <td>{e.designation || '—'}</td>
                <td>{e.joining}</td>
                <td><span className={`badge ${e.status === 'active' ? 'badge-success' : 'badge-neutral'}`}>{e.status}</span></td>
                <td><div className={style.actions}>
                  <Link to={`/company-admin/employees/${e.id}`} className={style.actionBtn} title="View"><Eye /></Link>
                  <button className={style.actionBtn} title="Documents"><Folder /></button>
                  <button className={classnames(style.actionBtn, style.dangerBtn)} title="Delete" onClick={() => removeEmployee(e.id)}><Trash2 /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
