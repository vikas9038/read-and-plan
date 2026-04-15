import { Edit, Trash2 } from 'lucide-react';
import classnames from 'classnames';
import style from './departments-table.module.css';
import { useDepartments } from '../../hooks/use-departments';
import { useAuth } from '../../hooks/use-auth';

export interface DepartmentsTableProps { className?: string; }

export function DepartmentsTable({ className }: DepartmentsTableProps) {
  const { user } = useAuth();
  const { departments, removeDepartment } = useDepartments(user?.companyId);

  if (departments.length === 0) {
    return (
      <div className={classnames(style.root, className)}>
        <div className={style.empty}>No departments yet. Create your first department.</div>
      </div>
    );
  }

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Name</th><th>Code</th><th>Description</th><th>Actions</th></tr></thead>
          <tbody>
            {departments.map((d) => (
              <tr key={d.id}>
                <td>{d.name}</td><td>{d.code}</td><td>{d.description || '—'}</td>
                <td><div className={style.actions}>
                  <button className={style.actionBtn}><Edit /></button>
                  <button className={classnames(style.actionBtn, style.dangerBtn)} onClick={() => removeDepartment(d.id)}><Trash2 /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
