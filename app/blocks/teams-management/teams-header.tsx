import { Link } from 'react-router';
import { Plus, Search } from 'lucide-react';
import classnames from 'classnames';
import style from './teams-header.module.css';

export interface TeamsHeaderProps { className?: string; }

export function TeamsHeader({ className }: TeamsHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}>
        <div className={style.left}><h1>Teams</h1><p>Manage company teams</p></div>
        <Link to="/company-admin/teams/create" className="btn btn-primary"><Plus size={16} /> Create Team</Link>
      </div>
      <div className={style.filters}>
        <div className={style.searchWrapper}><Search /><input className={style.searchInput} placeholder="Search teams..." /></div>
      </div>
    </div>
  );
}
