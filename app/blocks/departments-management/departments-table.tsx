import { Edit, Trash2 } from 'lucide-react';
import classnames from 'classnames';
import style from './departments-table.module.css';

export interface DepartmentsTableProps { className?: string; }

const DEPTS = [
  { name: 'Engineering', code: 'ENG', description: 'Software development and tech', employees: 85 },
  { name: 'Human Resources', code: 'HR', description: 'People management', employees: 12 },
  { name: 'Finance', code: 'FIN', description: 'Financial operations', employees: 18 },
  { name: 'Marketing', code: 'MKT', description: 'Marketing and growth', employees: 22 },
  { name: 'Operations', code: 'OPS', description: 'Day-to-day operations', employees: 30 },
];

export function DepartmentsTable({ className }: DepartmentsTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Name</th><th>Code</th><th>Description</th><th>Employees</th><th>Actions</th></tr></thead>
          <tbody>
            {DEPTS.map((d) => (
              <tr key={d.code}>
                <td>{d.name}</td><td>{d.code}</td><td>{d.description}</td><td>{d.employees}</td>
                <td><div className={style.actions}>
                  <button className={style.actionBtn}><Edit /></button>
                  <button className={classnames(style.actionBtn, style.dangerBtn)}><Trash2 /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
