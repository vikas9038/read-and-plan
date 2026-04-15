import classnames from 'classnames';
import style from './attendance-header.module.css';

export interface AttendanceHeaderProps { className?: string; }

export function AttendanceHeader({ className }: AttendanceHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}><div className={style.left}><h1>My Attendance</h1><p>View your monthly attendance record</p></div></div>
      <div className={style.controls}>
        <select className="filter-select"><option>December 2025</option><option>November 2025</option><option>October 2025</option></select>
      </div>
    </div>
  );
}
