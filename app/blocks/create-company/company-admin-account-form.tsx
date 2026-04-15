import { Shield } from 'lucide-react';
import classnames from 'classnames';
import style from './company-admin-account-form.module.css';
import type { CompanyFormData } from '../../hooks/use-create-company';

export interface CompanyAdminAccountFormProps {
  className?: string;
  form: CompanyFormData;
  errors: Partial<Record<keyof CompanyFormData, string>>;
  setField: (field: keyof CompanyFormData, value: string) => void;
}

export function CompanyAdminAccountForm({ className, form, errors, setField }: CompanyAdminAccountFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.sectionTitle}>Company Admin Account</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Full Name *</label>
          <input
            className={classnames(style.input, errors.adminName && style.inputError)}
            type="text"
            placeholder="John Smith"
            value={form.adminName}
            onChange={(e) => setField('adminName', e.target.value)}
          />
          {errors.adminName && <span className={style.errorText}>{errors.adminName}</span>}
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>User ID</label>
          <input
            className={style.input}
            type="text"
            placeholder="john.smith"
            value={form.adminUserId}
            onChange={(e) => setField('adminUserId', e.target.value)}
          />
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Email *</label>
          <input
            className={classnames(style.input, errors.adminEmail && style.inputError)}
            type="email"
            placeholder="john@techcorp.com"
            value={form.adminEmail}
            onChange={(e) => setField('adminEmail', e.target.value)}
          />
          {errors.adminEmail && <span className={style.errorText}>{errors.adminEmail}</span>}
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Mobile Number</label>
          <input
            className={style.input}
            type="tel"
            placeholder="+91 9876543210"
            value={form.adminMobile}
            onChange={(e) => setField('adminMobile', e.target.value)}
          />
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Password *</label>
          <input
            className={classnames(style.input, errors.adminPassword && style.inputError)}
            type="password"
            placeholder="Minimum 8 characters"
            value={form.adminPassword}
            onChange={(e) => setField('adminPassword', e.target.value)}
          />
          {errors.adminPassword && <span className={style.errorText}>{errors.adminPassword}</span>}
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Confirm Password *</label>
          <input
            className={classnames(style.input, errors.adminConfirmPassword && style.inputError)}
            type="password"
            placeholder="Repeat password"
            value={form.adminConfirmPassword}
            onChange={(e) => setField('adminConfirmPassword', e.target.value)}
          />
          {errors.adminConfirmPassword && <span className={style.errorText}>{errors.adminConfirmPassword}</span>}
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Role</label>
          <div className={style.roleTag}>
            <Shield size={16} /> Company Admin
          </div>
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Account Status</label>
          <select
            className={style.select}
            value={form.adminStatus}
            onChange={(e) => setField('adminStatus', e.target.value)}
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>
      </div>
    </div>
  );
}
