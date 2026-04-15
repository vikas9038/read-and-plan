import classnames from 'classnames';
import style from './edit-company-admin-form.module.css';

export interface EditCompanyAdminFormProps {
  className?: string;
  companyId?: string;
}

export function EditCompanyAdminForm({ className, companyId }: EditCompanyAdminFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.sectionTitle}>Edit Company Admin</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Full Name *</label>
          <input className={style.input} defaultValue="John Smith" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Email *</label>
          <input className={style.input} type="email" defaultValue="john@techcorp.com" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Phone</label>
          <input className={style.input} defaultValue="+91 9876543210" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Status</label>
          <select className={style.select}>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>New Password (leave blank to keep)</label>
          <input className={style.input} type="password" placeholder="Enter new password" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Confirm New Password</label>
          <input className={style.input} type="password" placeholder="Confirm new password" />
        </div>
      </div>
    </div>
  );
}
