import { useState, useEffect } from 'react';

export type AttendanceStatus = 'present' | 'absent' | 'half-day' | 'leave' | 'holiday' | 'week-off';

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  date: string;
  status: AttendanceStatus;
  companyId: string;
}

const STORAGE_KEY = 'omnipayroll_attendance';

function load(): AttendanceRecord[] {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]'); } catch { return []; }
}
function save(items: AttendanceRecord[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function useAttendance(companyId?: string, date?: string) {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);

  function reload() {
    let all = load();
    if (companyId) all = all.filter((r) => r.companyId === companyId);
    if (date) all = all.filter((r) => r.date === date);
    setRecords(all);
  }

  useEffect(() => { reload(); }, [companyId, date]); // eslint-disable-line

  function upsertRecord(rec: AttendanceRecord) {
    const all = load();
    const idx = all.findIndex((r) => r.employeeId === rec.employeeId && r.date === rec.date);
    if (idx >= 0) all[idx] = rec; else all.push(rec);
    save(all);
    reload();
  }

  function removeRecord(id: string) {
    save(load().filter((r) => r.id !== id));
    reload();
  }

  return { records, upsertRecord, removeRecord };
}
