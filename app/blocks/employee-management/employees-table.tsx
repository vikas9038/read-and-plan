import { Link } from 'react-router';
import { Eye, Edit, Trash2, Folder } from 'lucide-react';
import classnames from 'classnames';
import style from './employees-table.module.css';

export interface EmployeesTableProps { className?: string; }

const EMPLOYEES = [
  { id: '1', code: 'EMP001', name: 'Rahul Sharma', email: 'rahul@techcorp.com', phone: '+91 9876543240', dept: 'Engineering', designation: 'Sr. Developer', joining: '2022-03-15', status: 'active' },
  { id: '2', code: 'EMP002', name: 'Priya Patel', email: 'priya@techcorp.com', phone: '+91 9876543241', dept: 'HR', designation: 'HR Executive', joining: '2021-07-01', status: 'active' },
  { id: '3', code: 'EMP003', name: 'Amit Kumar', email: 'amit@techcorp.com', phone: '+91 9876543242', dept: 'Finance', designation: 'Finance Analyst', joining: '2023-01-10', status: 'active' },
  { id: '4', code: 'EMP004', name: 'Sneha Rao', email: 'sneha@techcorp.com', phone: '+91 9876543243', dept: 'Marketing', designation: 'Marketing Exec', joining: '2022-11-20', status: 'inactive' },
  { id: '5', code: 'EMP005', name: 'Vivek Singh', email: 'vivek@techcorp.com', phone: '+91 9876543244', dept: 'Engineering', designation: 'QA Engineer', joining: '2021-05-01', status: 'active' },
];

export function EmployeesTable({ className }: EmployeesTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr><th>Employee</th><th>Code</th><th>Phone</th><th>Department</th><th>Designation</th><th>Joining Date</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {EMPLOYEES.map((e) => (
              <tr key={e.id}>
                <td><div className={style.name}>{e.name}</div><div className={style.email}>{e.email}</div></td>
                <td>{e.code}</td><td>{e.phone}</td><td>{e.dept}</td><td>{e.designation}</td><td>{e.joining}</td>
                <td><span className={`badge ${e.status === 'active' ? 'badge-success' : 'badge-neutral'}`}>{e.status}</span></td>
                <td><div className={style.actions}>
                  <Link to={`/company-admin/employees/${e.id}`} className={style.actionBtn}><Eye /></Link>
                  <button className={style.actionBtn}><Edit /></button>
                  <button className={style.actionBtn}><Folder /></button>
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
