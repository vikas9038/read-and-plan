import { Upload, Search } from 'lucide-react';
import classnames from 'classnames';
import style from './documents-header.module.css';

export interface DocumentsHeaderProps { className?: string; }

export function DocumentsHeader({ className }: DocumentsHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}>
        <div className={style.left}><h1>Documents Management</h1><p>Manage company and employee documents</p></div>
        <button className="btn btn-primary"><Upload size={16} /> Upload Document</button>
      </div>
      <div className={style.controls}>
        <div className={style.searchWrapper}><Search /><input className={style.searchInput} placeholder="Search documents..." /></div>
        <select className="filter-select"><option>All Categories</option><option>Identity</option><option>Qualification</option><option>Employment</option><option>Other</option></select>
      </div>
    </div>
  );
}
