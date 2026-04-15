import { useState, useEffect } from 'react';

export type LeaveStatus = 'pending' | 'approved' | 'rejected';

export interface LeaveType {
  id: string;
  name: string;
  daysPerYear: string;
  paid: boolean;
  companyId: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  type: string;
  from: string;
  to: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  companyId: string;
  createdAt: string;
}

const TYPES_KEY = 'omnipayroll_leave_types';
const REQUESTS_KEY = 'omnipayroll_leave_requests';

const DEFAULT_LEAVE_TYPES: Omit<LeaveType, 'companyId'>[] = [
  { id: 'lt_casual', name: 'Casual Leave', daysPerYear: '12', paid: true },
  { id: 'lt_sick', name: 'Sick Leave', daysPerYear: '12', paid: true },
  { id: 'lt_annual', name: 'Annual Leave', daysPerYear: '15', paid: true },
  { id: 'lt_unpaid', name: 'Unpaid Leave', daysPerYear: 'Unlimited', paid: false },
  { id: 'lt_maternity', name: 'Maternity Leave', daysPerYear: '182', paid: true },
  { id: 'lt_paternity', name: 'Paternity Leave', daysPerYear: '15', paid: true },
];

function loadTypes(): LeaveType[] {
  try { return JSON.parse(localStorage.getItem(TYPES_KEY) ?? '[]'); } catch { return []; }
}
function loadRequests(): LeaveRequest[] {
  try { return JSON.parse(localStorage.getItem(REQUESTS_KEY) ?? '[]'); } catch { return []; }
}
function saveTypes(items: LeaveType[]): void { localStorage.setItem(TYPES_KEY, JSON.stringify(items)); }
function saveRequests(items: LeaveRequest[]): void { localStorage.setItem(REQUESTS_KEY, JSON.stringify(items)); }

export function useLeaveTypes(companyId?: string) {
  const [types, setTypes] = useState<LeaveType[]>([]);

  function reload() {
    let all = loadTypes();
    if (companyId) {
      const companyTypes = all.filter((t) => t.companyId === companyId);
      // Seed defaults if none exist for this company
      if (companyTypes.length === 0 && companyId) {
        const defaults = DEFAULT_LEAVE_TYPES.map((t) => ({ ...t, companyId }));
        const merged = [...all, ...defaults];
        saveTypes(merged);
        setTypes(defaults);
        return;
      }
      setTypes(companyTypes);
    } else {
      setTypes(all);
    }
  }

  useEffect(() => { reload(); }, [companyId]); // eslint-disable-line

  function addType(t: LeaveType) {
    const all = loadTypes();
    all.push(t);
    saveTypes(all);
    reload();
  }

  function removeType(id: string) {
    saveTypes(loadTypes().filter((t) => t.id !== id));
    reload();
  }

  return { types, addType, removeType };
}

export function useLeaveRequests(companyId?: string) {
  const [requests, setRequests] = useState<LeaveRequest[]>([]);

  function reload() {
    let all = loadRequests();
    if (companyId) all = all.filter((r) => r.companyId === companyId);
    setRequests(all);
  }

  useEffect(() => { reload(); }, [companyId]); // eslint-disable-line

  function addRequest(r: LeaveRequest) {
    const all = loadRequests();
    all.push(r);
    saveRequests(all);
    reload();
  }

  function updateStatus(id: string, status: LeaveStatus) {
    const all = loadRequests();
    const idx = all.findIndex((r) => r.id === id);
    if (idx >= 0) all[idx].status = status;
    saveRequests(all);
    reload();
  }

  const pending = requests.filter((r) => r.status === 'pending');
  const history = requests.filter((r) => r.status !== 'pending');

  return { requests, pending, history, addRequest, updateStatus };
}
