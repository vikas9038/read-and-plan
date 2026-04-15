import { Upload, FileText } from 'lucide-react';
import classnames from 'classnames';
import style from './attendance-header.module.css';

export interface AttendanceHeaderProps { className?: string; }

export function AttendanceHeader({ className }: AttendanceHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}>
        <div className={style.left}><h1>Attendance Management</h1><p>Track daily attendance for all employees</p></div>
        <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
          <button className="btn btn-secondary"><Upload size={16} /> Import</button>
          <button className="btn btn-secondary"><FileText size={16} /> Report</button>
        </div>
      </div>
      <div className={style.controls}>
        <input className={style.input} type="date" defaultValue={new Date().toISOString().split('T')[0]} />
        <select className="filter-select"><option>All Employees</option><option>Engineering</option><option>HR</option></select>
        <select className="filter-select"><option>All Status</option><option>Present</option><option>Absent</option><option>Leave</option></select>
      </div>
    </div>
  );
}
