import { Edit } from 'lucide-react';
import classnames from 'classnames';
import style from './attendance-table.module.css';

export interface AttendanceTableProps { className?: string; }

const STATUS_CLASS: Record<string, string> = {
  present: 'badge-success', absent: 'badge-error', 'half-day': 'badge-warning',
  leave: 'badge-info', holiday: 'badge-neutral', 'week-off': 'badge-neutral',
};

const EMPLOYEES = [
  { name: 'Rahul Sharma', dept: 'Engineering', status: 'present' },
  { name: 'Priya Patel', dept: 'HR', status: 'present' },
  { name: 'Amit Kumar', dept: 'Finance', status: 'leave' },
  { name: 'Sneha Rao', dept: 'Marketing', status: 'absent' },
  { name: 'Vivek Singh', dept: 'Engineering', status: 'half-day' },
  { name: 'Ritu Sharma', dept: 'Engineering', status: 'present' },
];

export function AttendanceTable({ className }: AttendanceTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Department</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {EMPLOYEES.map((e, i) => (
              <tr key={i}>
                <td>{e.name}</td><td>{e.dept}</td>
                <td><span className={`badge ${STATUS_CLASS[e.status]}`}>{e.status.replace('-', ' ')}</span></td>
                <td><button className={style.actionBtn}><Edit /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
