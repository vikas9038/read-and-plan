import { Edit, Trash2 } from 'lucide-react';
import classnames from 'classnames';
import style from './branches-table.module.css';
import { useBranches } from '../../hooks/use-branches';
import { useAuth } from '../../hooks/use-auth';

export interface BranchesTableProps { className?: string; }

export function BranchesTable({ className }: BranchesTableProps) {
  const { user } = useAuth();
  const { branches, removeBranch } = useBranches(user?.companyId);

  if (branches.length === 0) {
    return (
      <div className={classnames(style.root, className)}>
        <div className={style.empty}>No branches yet. Create your first branch.</div>
      </div>
    );
  }

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Branch Name</th><th>Code</th><th>Location</th><th>Address</th><th>Actions</th></tr></thead>
          <tbody>
            {branches.map((b) => (
              <tr key={b.id}>
                <td>{b.name}</td><td>{b.code}</td><td>{b.location || '—'}</td><td>{b.address || '—'}</td>
                <td><div className={style.actions}>
                  <button className={style.actionBtn}><Edit /></button>
                  <button className={classnames(style.actionBtn, style.dangerBtn)} onClick={() => removeBranch(b.id)}><Trash2 /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
