import { Edit, Trash2, Key, Eye } from 'lucide-react';
import classnames from 'classnames';
import style from './hr-users-table.module.css';

export interface HrUsersTableProps { className?: string; }

const HR_USERS = [
  { id: '1', name: 'Anita Singh', email: 'anita@techcorp.com', userId: 'anita.singh', phone: '+91 9876543220', status: 'active', team: 'Engineering Team' },
  { id: '2', name: 'Raj Verma', email: 'raj@techcorp.com', userId: 'raj.verma', phone: '+91 9876543221', status: 'active', team: 'Sales Team' },
  { id: '3', name: 'Meena Gupta', email: 'meena@techcorp.com', userId: 'meena.gupta', phone: '+91 9876543222', status: 'inactive', team: 'Marketing Branch' },
];

export function HrUsersTable({ className }: HrUsersTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr><th>HR User</th><th>User ID</th><th>Phone</th><th>Status</th><th>Assigned To</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {HR_USERS.map((u) => (
              <tr key={u.id}>
                <td><div className={style.name}>{u.name}</div><div className={style.email}>{u.email}</div></td>
                <td>{u.userId}</td><td>{u.phone}</td>
                <td><span className={`badge ${u.status === 'active' ? 'badge-success' : 'badge-neutral'}`}>{u.status}</span></td>
                <td>{u.team}</td>
                <td><div className={style.actions}>
                  <button className={style.actionBtn}><Eye /></button>
                  <button className={style.actionBtn}><Edit /></button>
                  <button className={style.actionBtn}><Key /></button>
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
