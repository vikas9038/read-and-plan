import { Edit, Trash2 } from 'lucide-react';
import classnames from 'classnames';
import style from './teams-table.module.css';

export interface TeamsTableProps { className?: string; }

const TEAMS = [
  { name: 'Engineering Team', code: 'ENG-T1', hr: 'Anita Singh', branch: 'Mumbai HQ', employees: 45 },
  { name: 'Sales Team', code: 'SAL-T1', hr: 'Raj Verma', branch: 'Delhi Office', employees: 28 },
  { name: 'Marketing Team', code: 'MKT-T1', hr: 'Meena Gupta', branch: 'Mumbai HQ', employees: 22 },
];

export function TeamsTable({ className }: TeamsTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Team Name</th><th>Code</th><th>Assigned HR</th><th>Branch</th><th>Employees</th><th>Actions</th></tr></thead>
          <tbody>
            {TEAMS.map((t) => (
              <tr key={t.code}>
                <td>{t.name}</td><td>{t.code}</td><td>{t.hr}</td><td>{t.branch}</td><td>{t.employees}</td>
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
