import { Download, FileText } from 'lucide-react';
import classnames from 'classnames';
import style from './report-filters.module.css';

export interface ReportFiltersProps { className?: string; }

export function ReportFilters({ className }: ReportFiltersProps) {
  return (
    <div className={classnames(style.root, className)}>
      <select className="filter-select">
        <option>This Month</option>
        <option>Last Month</option>
        <option>This Quarter</option>
        <option>This Year</option>
      </select>
      <select className="filter-select">
        <option value="">All Companies</option>
      </select>
      <div className={style.exportBtns}>
        <button className="btn btn-secondary btn-sm"><Download size={14} /> Export CSV</button>
        <button className="btn btn-secondary btn-sm"><FileText size={14} /> Export PDF</button>
      </div>
    </div>
  );
}
