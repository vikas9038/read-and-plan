import { Link } from 'react-router';
import { Edit } from 'lucide-react';
import classnames from 'classnames';
import style from './company-admin-information.module.css';

export interface CompanyAdminInformationProps {
  className?: string;
  companyId?: string;
}

export function CompanyAdminInformation({ className, companyId }: CompanyAdminInformationProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h3 className={style.title}>Company Admin</h3>
        <Link to={`/super-admin/companies/${companyId}/edit`} className="btn btn-secondary btn-sm">
          <Edit size={14} /> Edit Admin
        </Link>
      </div>
      <div className={style.adminCard}>
        <div className={style.avatar}>—</div>
        <div className={style.adminInfo}>
          <h4>No admin assigned</h4>
          <p>—</p>
        </div>
      </div>
      <div className={style.fields}>
        <div className={style.field}><span className={style.fieldLabel}>User ID</span><span className={style.fieldValue}>—</span></div>
        <div className={style.field}><span className={style.fieldLabel}>Phone</span><span className={style.fieldValue}>—</span></div>
        <div className={style.field}><span className={style.fieldLabel}>Status</span><span className="badge badge-neutral">—</span></div>
      </div>
    </div>
  );
}
