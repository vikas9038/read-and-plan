import classnames from 'classnames';
import style from './edit-company-admin-form.module.css';
import type { Company } from '../../hooks/use-companies';

export interface EditCompanyAdminFormProps {
  className?: string;
  form: Partial<Company>;
  errors: Record<string, string>;
  setField: <K extends keyof Company>(field: K, value: Company[K]) => void;
  adminPassword: string;
  setAdminPassword: (v: string) => void;
  adminConfirm: string;
  setAdminConfirm: (v: string) => void;
}

export function EditCompanyAdminForm({ className, form, errors, setField, adminPassword, setAdminPassword, adminConfirm, setAdminConfirm }: EditCompanyAdminFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.sectionTitle}>Company Admin</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Full Name *</label>
          <input className={classnames(style.input, errors.adminName && style.inputError)} value={form.adminName ?? ''} onChange={(e) => setField('adminName', e.target.value)} placeholder="Admin full name" />
          {errors.adminName && <span className={style.error}>{errors.adminName}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Email *</label>
          <input className={classnames(style.input, errors.adminEmail && style.inputError)} type="email" value={form.adminEmail ?? ''} onChange={(e) => setField('adminEmail', e.target.value)} placeholder="admin@company.com" />
          {errors.adminEmail && <span className={style.error}>{errors.adminEmail}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Mobile</label>
          <input className={style.input} value={form.adminMobile ?? ''} onChange={(e) => setField('adminMobile', e.target.value)} placeholder="+91 XXXXXXXXXX" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Status</label>
          <select className={style.select} value={form.adminStatus ?? 'Active'} onChange={(e) => setField('adminStatus', e.target.value)}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>New Password (leave blank to keep)</label>
          <input className={classnames(style.input, errors.adminPassword && style.inputError)} type="password" value={adminPassword} onChange={(e) => setAdminPassword(e.target.value)} placeholder="Min 8 characters" />
          {errors.adminPassword && <span className={style.error}>{errors.adminPassword}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Confirm New Password</label>
          <input className={classnames(style.input, errors.adminConfirm && style.inputError)} type="password" value={adminConfirm} onChange={(e) => setAdminConfirm(e.target.value)} placeholder="Repeat new password" />
          {errors.adminConfirm && <span className={style.error}>{errors.adminConfirm}</span>}
        </div>
      </div>
    </div>
  );
}
