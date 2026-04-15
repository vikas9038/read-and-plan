import classnames from 'classnames';
import style from './report-display.module.css';

export interface ReportDisplayProps { className?: string; reportType?: string; }

const REPORT_DATA = [
  { employee: 'Rahul Sharma', department: 'Engineering', basicSalary: '₹40,000', deductions: '₹5,200', netSalary: '₹34,800', month: 'December 2025', status: 'Processed' },
  { employee: 'Priya Patel', department: 'HR', basicSalary: '₹35,000', deductions: '₹4,550', netSalary: '₹30,450', month: 'December 2025', status: 'Processed' },
  { employee: 'Amit Kumar', department: 'Finance', basicSalary: '₹45,000', deductions: '₹5,850', netSalary: '₹39,150', month: 'December 2025', status: 'Pending' },
  { employee: 'Sneha Rao', department: 'Marketing', basicSalary: '₹32,000', deductions: '₹4,160', netSalary: '₹27,840', month: 'December 2025', status: 'Processed' },
];

export function ReportDisplay({ className, reportType }: ReportDisplayProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr><th>Employee</th><th>Department</th><th>Basic Salary</th><th>Deductions</th><th>Net Salary</th><th>Month</th><th>Status</th></tr>
          </thead>
          <tbody>
            {REPORT_DATA.map((r, i) => (
              <tr key={i}>
                <td>{r.employee}</td><td>{r.department}</td><td>{r.basicSalary}</td>
                <td>{r.deductions}</td><td>{r.netSalary}</td><td>{r.month}</td>
                <td><span className={`badge ${r.status === 'Processed' ? 'badge-success' : 'badge-warning'}`}>{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
