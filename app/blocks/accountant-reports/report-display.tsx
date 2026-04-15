import classnames from 'classnames';
import style from './report-display.module.css';

export interface ReportDisplayProps { className?: string; reportType?: string; }

const DATA = [
  { employee: 'Rahul Sharma', basic: '₹25,000', hra: '₹10,000', deductions: '₹2,750', net: '₹37,250', month: 'December 2025' },
  { employee: 'Priya Patel', basic: '₹20,000', hra: '₹8,000', deductions: '₹2,240', net: '₹29,760', month: 'December 2025' },
  { employee: 'Amit Kumar', basic: '₹28,000', hra: '₹11,200', deductions: '₹3,556', net: '₹41,244', month: 'December 2025' },
];

export function ReportDisplay({ className, reportType }: ReportDisplayProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Employee</th><th>Basic</th><th>HRA</th><th>Deductions</th><th>Net Salary</th><th>Month</th></tr></thead>
          <tbody>
            {DATA.map((r, i) => (
              <tr key={i}><td>{r.employee}</td><td>{r.basic}</td><td>{r.hra}</td><td>{r.deductions}</td><td>{r.net}</td><td>{r.month}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
