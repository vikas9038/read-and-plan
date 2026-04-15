import classnames from 'classnames';
import style from './payroll-summary.module.css';
import { usePayroll } from '../../hooks/use-payroll';
import { useAuth } from '../../hooks/use-auth';

export interface PayrollSummaryProps { className?: string; }

function fmt(n: number) { return `₹${n.toLocaleString('en-IN')}`; }

export function PayrollSummary({ className }: PayrollSummaryProps) {
  const { user } = useAuth();
  const month = new Date().toISOString().slice(0, 7);
  const { totals } = usePayroll(user?.companyId, month);

  const cards = [
    { label: 'Total Employees', value: totals.employees.toString() },
    { label: 'Total Earnings', value: fmt(totals.earnings) },
    { label: 'Total Deductions', value: fmt(totals.deductions) },
    { label: 'Net Salary', value: fmt(totals.netSalary) },
    { label: 'Status', value: totals.employees > 0 ? 'Processing' : 'No Data' },
  ];

  return (
    <div className={classnames(style.root, className)}>
      {cards.map((c) => (
        <div key={c.label} className={style.card}>
          <div className={style.label}>{c.label}</div>
          <div className={style.value}>{c.value}</div>
        </div>
      ))}
    </div>
  );
}
