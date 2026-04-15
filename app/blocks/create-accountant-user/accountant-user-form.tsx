import classnames from 'classnames';
import style from './accountant-user-form.module.css';
import type { AccountantUserFormData } from '../../hooks/use-create-accountant-user';

export interface AccountantUserFormProps {
  className?: string;
  form: AccountantUserFormData;
  errors: Partial<Record<keyof AccountantUserFormData, string>>;
  setField: (field: keyof AccountantUserFormData, value: string) => void;
}

export function AccountantUserForm({ className, form, errors, setField }: AccountantUserFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Accountant User Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Full Name *</label>
          <input className={classnames(style.input, errors.name && style.inputError)} value={form.name} onChange={(e) => setField('name', e.target.value)} placeholder="Full name" />
          {errors.name && <span className={style.error}>{errors.name}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Email *</label>
          <input className={classnames(style.input, errors.email && style.inputError)} type="email" value={form.email} onChange={(e) => setField('email', e.target.value)} placeholder="Email address" />
          {errors.email && <span className={style.error}>{errors.email}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>User ID</label>
          <input className={style.input} value={form.userId} onChange={(e) => setField('userId', e.target.value)} placeholder="Username (optional)" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Phone</label>
          <input className={style.input} type="tel" value={form.phone} onChange={(e) => setField('phone', e.target.value)} placeholder="Phone number" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Password *</label>
          <input className={classnames(style.input, errors.password && style.inputError)} type="password" value={form.password} onChange={(e) => setField('password', e.target.value)} placeholder="Min 8 characters" />
          {errors.password && <span className={style.error}>{errors.password}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Confirm Password *</label>
          <input className={classnames(style.input, errors.confirmPassword && style.inputError)} type="password" value={form.confirmPassword} onChange={(e) => setField('confirmPassword', e.target.value)} placeholder="Repeat password" />
          {errors.confirmPassword && <span className={style.error}>{errors.confirmPassword}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Account Status</label>
          <select className={style.select} value={form.status} onChange={(e) => setField('status', e.target.value)}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>
    </div>
  );
}
