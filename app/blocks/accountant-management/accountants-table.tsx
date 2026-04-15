import { Edit, Trash2, Key, Eye } from 'lucide-react';
import classnames from 'classnames';
import style from './accountants-table.module.css';

export interface AccountantsTableProps { className?: string; }

const ACCOUNTANTS = [
  { id: '1', name: 'Vikram Rao', email: 'vikram@techcorp.com', userId: 'vikram.rao', phone: '+91 9876543230', status: 'active' },
  { id: '2', name: 'Sunita Joshi', email: 'sunita@techcorp.com', userId: 'sunita.joshi', phone: '+91 9876543231', status: 'active' },
];

export function AccountantsTable({ className }: AccountantsTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr><th>Accountant</th><th>User ID</th><th>Phone</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {ACCOUNTANTS.map((u) => (
              <tr key={u.id}>
                <td><div className={style.name}>{u.name}</div><div className={style.email}>{u.email}</div></td>
                <td>{u.userId}</td><td>{u.phone}</td>
                <td><span className={`badge ${u.status === 'active' ? 'badge-success' : 'badge-neutral'}`}>{u.status}</span></td>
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
