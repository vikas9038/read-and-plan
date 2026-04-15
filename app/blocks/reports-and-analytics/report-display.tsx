import classnames from 'classnames';
import style from './report-display.module.css';

export interface ReportDisplayProps { className?: string; reportType?: string; }

export function ReportDisplay({ className, reportType }: ReportDisplayProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Basic Salary</th>
              <th>Deductions</th>
              <th>Net Salary</th>
              <th>Month</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={7} className={style.emptyState}>
                No report data available. Select filters and generate a report.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
