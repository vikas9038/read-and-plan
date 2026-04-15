import classnames from 'classnames';
import style from './attendance-table.module.css';

export interface AttendanceTableProps { className?: string; }

const EMPLOYEES = [
  { name: 'Vivek Singh', status: 'present' },
  { name: 'Ritu Sharma', status: 'leave' },
  { name: 'Deepak Nair', status: 'present' },
];

const STATUS_CLASS: Record<string, string> = { present: 'badge-success', absent: 'badge-error', leave: 'badge-info', 'half-day': 'badge-warning' };

export function AttendanceTable({ className }: AttendanceTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Status</th><th>Update Status</th></tr></thead>
          <tbody>
            {EMPLOYEES.map((e, i) => (
              <tr key={i}>
                <td>{e.name}</td>
                <td><span className={`badge ${STATUS_CLASS[e.status]}`}>{e.status}</span></td>
                <td>
                  <select className={style.select} defaultValue={e.status}>
                    <option value="present">Present</option>
                    <option value="absent">Absent</option>
                    <option value="half-day">Half Day</option>
                    <option value="leave">Leave</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
