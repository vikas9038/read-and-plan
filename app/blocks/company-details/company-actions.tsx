import { Link } from 'react-router';
import { Edit, PauseCircle, FileText, Trash2, Key } from 'lucide-react';
import classnames from 'classnames';
import style from './company-actions.module.css';

export interface CompanyActionsProps {
  className?: string;
  companyId?: string;
}

export function CompanyActions({ className, companyId = '1' }: CompanyActionsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Actions</h3>
      <div className={style.actions}>
        <Link to={`/super-admin/companies/${companyId}/edit`} className={style.actionBtn}>
          <Edit /> Edit Company
        </Link>
        <Link to={`/super-admin/companies/${companyId}/edit`} className={style.actionBtn}>
          <Key /> Edit Company Admin
        </Link>
        <button className={style.actionBtn}>
          <PauseCircle /> Suspend Company
        </button>
        <Link to="/super-admin/invoices" className={style.actionBtn}>
          <FileText /> View Invoices
        </Link>
        <button className={classnames(style.actionBtn, style.dangerBtn)}>
          <Trash2 /> Delete Company
        </button>
      </div>
    </div>
  );
}
