import { Shield } from 'lucide-react';
import classnames from 'classnames';
import style from './company-admin-account-form.module.css';

export interface CompanyAdminAccountFormProps {
  className?: string;
}

export function CompanyAdminAccountForm({ className }: CompanyAdminAccountFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.sectionTitle}>Company Admin Account</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Full Name *</label>
          <input className={style.input} type="text" placeholder="John Smith" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>User ID *</label>
          <input className={style.input} type="text" placeholder="john.smith" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Email *</label>
          <input className={style.input} type="email" placeholder="john@techcorp.com" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Mobile Number *</label>
          <input className={style.input} type="tel" placeholder="+91 9876543210" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Password *</label>
          <input className={style.input} type="password" placeholder="Minimum 8 characters" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Confirm Password *</label>
          <input className={style.input} type="password" placeholder="Repeat password" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Role</label>
          <div className={style.roleTag}>
            <Shield size={16} /> Company Admin
          </div>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Account Status</label>
          <select className={style.select}>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>
      </div>
    </div>
  );
}
