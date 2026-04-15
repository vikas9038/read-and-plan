import { useState } from 'react';
import { Edit } from 'lucide-react';
import classnames from 'classnames';
import style from './attendance-table.module.css';
import { useAttendance, type AttendanceStatus } from '../../hooks/use-attendance';
import { useEmployees } from '../../hooks/use-employees';
import { useAuth } from '../../hooks/use-auth';

export interface AttendanceTableProps { className?: string; }

const STATUS_CLASS: Record<string, string> = {
  present: 'badge-success', absent: 'badge-error', 'half-day': 'badge-warning',
  leave: 'badge-info', holiday: 'badge-neutral', 'week-off': 'badge-neutral',
};

const STATUSES: AttendanceStatus[] = ['present', 'absent', 'half-day', 'leave', 'holiday', 'week-off'];

function todayStr() { return new Date().toISOString().split('T')[0]; }

export function AttendanceTable({ className }: AttendanceTableProps) {
  const { user } = useAuth();
  const { employees } = useEmployees(user?.companyId);
  const today = todayStr();
  const { records, upsertRecord } = useAttendance(user?.companyId, today);
  const [editId, setEditId] = useState<string | null>(null);

  function getStatus(empId: string): AttendanceStatus {
    return records.find((r) => r.employeeId === empId)?.status ?? 'present';
  }

  function handleStatusChange(emp: { id: string; name: string; dept: string }, status: AttendanceStatus) {
    upsertRecord({
      id: `att_${emp.id}_${today}`,
      employeeId: emp.id,
      employeeName: emp.name,
      department: emp.dept,
      date: today,
      status,
      companyId: user?.companyId ?? '',
    });
    setEditId(null);
  }

  if (employees.length === 0) {
    return (
      <div className={classnames(style.root, className)}>
        <div className={style.empty}>No employees found. Add employees first to manage attendance.</div>
      </div>
    );
  }

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Department</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {employees.map((emp) => {
              const status = getStatus(emp.id);
              return (
                <tr key={emp.id}>
                  <td>{emp.name}</td>
                  <td>{emp.dept || '—'}</td>
                  <td>
                    {editId === emp.id ? (
                      <select
                        className={style.statusSelect}
                        value={status}
                        autoFocus
                        onChange={(e) => handleStatusChange({ id: emp.id, name: emp.name, dept: emp.dept }, e.target.value as AttendanceStatus)}
                        onBlur={() => setEditId(null)}
                      >
                        {STATUSES.map((s) => <option key={s} value={s}>{s.replace('-', ' ')}</option>)}
                      </select>
                    ) : (
                      <span className={`badge ${STATUS_CLASS[status]}`}>{status.replace('-', ' ')}</span>
                    )}
                  </td>
                  <td>
                    <button className={style.actionBtn} onClick={() => setEditId(emp.id)} title="Edit status">
                      <Edit size={14} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
