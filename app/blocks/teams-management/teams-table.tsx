import { Edit, Trash2 } from 'lucide-react';
import classnames from 'classnames';
import style from './teams-table.module.css';
import { useTeams } from '../../hooks/use-teams';
import { useAuth } from '../../hooks/use-auth';

export interface TeamsTableProps { className?: string; }

export function TeamsTable({ className }: TeamsTableProps) {
  const { user } = useAuth();
  const { teams, removeTeam } = useTeams(user?.companyId);

  if (teams.length === 0) {
    return (
      <div className={classnames(style.root, className)}>
        <div className={style.empty}>No teams yet. Create your first team.</div>
      </div>
    );
  }

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Team Name</th><th>Code</th><th>Assigned HR</th><th>Branch</th><th>Actions</th></tr></thead>
          <tbody>
            {teams.map((t) => (
              <tr key={t.id}>
                <td>{t.name}</td><td>{t.code}</td><td>{t.hrName || '—'}</td><td>{t.branch || '—'}</td>
                <td><div className={style.actions}>
                  <button className={style.actionBtn}><Edit /></button>
                  <button className={classnames(style.actionBtn, style.dangerBtn)} onClick={() => removeTeam(t.id)}><Trash2 /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
