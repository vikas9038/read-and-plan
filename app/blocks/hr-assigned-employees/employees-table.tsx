import { Eye, Edit } from 'lucide-react';
import classnames from 'classnames';
import style from './employees-table.module.css';

export interface EmployeesTableProps { className?: string; }

const EMPLOYEES = [
  { name: 'Vivek Singh', email: 'vivek@techcorp.com', dept: 'Engineering', designation: 'QA Engineer', status: 'active' },
  { name: 'Ritu Sharma', email: 'ritu@techcorp.com', dept: 'Engineering', designation: 'Frontend Dev', status: 'leave' },
  { name: 'Deepak Nair', email: 'deepak@techcorp.com', dept: 'Engineering', designation: 'Backend Dev', status: 'active' },
];

export function EmployeesTable({ className }: EmployeesTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Department</th><th>Designation</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {EMPLOYEES.map((e, i) => (
              <tr key={i}>
                <td><div className={style.name}>{e.name}</div><div className={style.email}>{e.email}</div></td>
                <td>{e.dept}</td><td>{e.designation}</td>
                <td><span className={`badge ${e.status === 'active' ? 'badge-success' : 'badge-warning'}`}>{e.status}</span></td>
                <td><div className={style.actions}>
                  <button className={style.actionBtn}><Eye /></button>
                  <button className={style.actionBtn}><Edit /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
