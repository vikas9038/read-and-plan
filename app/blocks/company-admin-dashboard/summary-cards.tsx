import { Users, UserCheck, Calculator, Layers, MapPin, Users2, Clock } from 'lucide-react';
import classnames from 'classnames';
import style from './summary-cards.module.css';
import { useAuth } from '../../hooks/use-auth';
import { useHrUsers } from '../../hooks/use-hr-users';
import { useAccountantUsers } from '../../hooks/use-accountant-users';
import { useEmployees } from '../../hooks/use-employees';
import { useDepartments } from '../../hooks/use-departments';
import { useBranches } from '../../hooks/use-branches';
import { useTeams } from '../../hooks/use-teams';

export interface SummaryCardsProps { className?: string; }

export function SummaryCards({ className }: SummaryCardsProps) {
  const { user } = useAuth();
  const cid = user?.companyId;
  const { employees } = useEmployees(cid);
  const { users: hrUsers } = useHrUsers(cid);
  const { users: accountants } = useAccountantUsers(cid);
  const { departments } = useDepartments(cid);
  const { branches } = useBranches(cid);
  const { teams } = useTeams(cid);

  const cards = [
    { label: 'Total Employees', value: String(employees.length), icon: Users, color: '#4f6ef7', bg: 'rgba(79,110,247,0.12)' },
    { label: 'HR Users', value: String(hrUsers.length), icon: UserCheck, color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
    { label: 'Accountants', value: String(accountants.length), icon: Calculator, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
    { label: 'Departments', value: String(departments.length), icon: Layers, color: '#7c3aed', bg: 'rgba(124,58,237,0.12)' },
    { label: 'Branches', value: String(branches.length), icon: MapPin, color: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
    { label: 'Teams', value: String(teams.length), icon: Users2, color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
    { label: 'Pending Approvals', value: '0', icon: Clock, color: '#ef4444', bg: 'rgba(239,68,68,0.12)' },
  ];

  return (
    <div className={classnames(style.root, className)}>
      {cards.map((c) => (
        <div key={c.label} className={style.card}>
          <div className={style.iconBox} style={{ background: c.bg }}><c.icon style={{ color: c.color }} /></div>
          <div className={style.value}>{c.value}</div>
          <div className={style.label}>{c.label}</div>
        </div>
      ))}
    </div>
  );
}
