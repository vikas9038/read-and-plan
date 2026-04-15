import { Edit, Trash2, Key, Eye } from 'lucide-react';
import classnames from 'classnames';
import style from './accountants-table.module.css';
import { useAccountantUsers } from '../../hooks/use-accountant-users';
import { useAuth } from '../../hooks/use-auth';

export interface AccountantsTableProps { className?: string; }

export function AccountantsTable({ className }: AccountantsTableProps) {
  const { user } = useAuth();
  const { users, removeUser } = useAccountantUsers(user?.companyId);

  if (users.length === 0) {
    return (
      <div className={classnames(style.root, className)}>
        <div className={style.empty}>No accountants yet. Create your first accountant to get started.</div>
      </div>
    );
  }

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr><th>Accountant</th><th>User ID</th><th>Phone</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td><div className={style.name}>{u.name}</div><div className={style.email}>{u.email}</div></td>
                <td>{u.userId}</td>
                <td>{u.phone || '—'}</td>
                <td><span className={`badge ${u.status === 'active' ? 'badge-success' : 'badge-neutral'}`}>{u.status}</span></td>
                <td><div className={style.actions}>
                  <button className={style.actionBtn} title="View"><Eye /></button>
                  <button className={style.actionBtn} title="Edit"><Edit /></button>
                  <button className={style.actionBtn} title="Reset Password"><Key /></button>
                  <button className={classnames(style.actionBtn, style.dangerBtn)} title="Delete" onClick={() => removeUser(u.id)}><Trash2 /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
