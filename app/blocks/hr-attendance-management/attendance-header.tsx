import { Upload } from 'lucide-react';
import classnames from 'classnames';
import style from './attendance-header.module.css';

export interface AttendanceHeaderProps { className?: string; }

export function AttendanceHeader({ className }: AttendanceHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}>
        <div className={style.left}><h1>Attendance</h1><p>Manage attendance for your assigned employees</p></div>
        <button className="btn btn-secondary"><Upload size={16} /> Import</button>
      </div>
      <div className={style.controls}>
        <input className={style.input} type="date" defaultValue={new Date().toISOString().split('T')[0]} />
      </div>
    </div>
  );
}
