import { useEffect, useState } from 'react';
import classnames from 'classnames';
import style from './user-statistics.module.css';

export interface UserStatisticsProps {
  className?: string;
  companyId?: string;
}

function countForCompany(key: string, companyId: string): number {
  try {
    const raw = localStorage.getItem(key);
    const all: { companyId?: string }[] = raw ? JSON.parse(raw) : [];
    return all.filter((item) => item.companyId === companyId).length;
  } catch {
    return 0;
  }
}

export function UserStatistics({ className, companyId }: UserStatisticsProps) {
  const [stats, setStats] = useState({ hr: 0, accountants: 0, employees: 0 });

  useEffect(() => {
    if (!companyId) return;
    setStats({
      hr: countForCompany('omnipayroll_hr_users', companyId),
      accountants: countForCompany('omnipayroll_accountant_users', companyId),
      employees: countForCompany('omnipayroll_employees', companyId),
    });
  }, [companyId]);

  const active = stats.hr + stats.accountants + stats.employees;

  const items = [
    { label: 'HR Users', value: stats.hr },
    { label: 'Accountants', value: stats.accountants },
    { label: 'Employees', value: stats.employees },
    { label: 'Total Users', value: active },
  ];

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>User Statistics</h3>
      <div className={style.grid}>
        {items.map((s) => (
          <div key={s.label} className={style.statCard}>
            <div className={style.statValue}>{s.value}</div>
            <div className={style.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
