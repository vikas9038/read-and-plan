import classnames from 'classnames';
import style from './hr-user-form.module.css';
import type { HrUserFormData } from '../../hooks/use-create-hr-user';
import { useBranches } from '../../hooks/use-branches';
import { useAuth } from '../../hooks/use-auth';

export interface HrUserFormProps {
  className?: string;
  form: HrUserFormData;
  errors: Partial<Record<keyof HrUserFormData, string>>;
  setField: (field: keyof HrUserFormData, value: string) => void;
}

export function HrUserForm({ className, form, errors, setField }: HrUserFormProps) {
  const { user } = useAuth();
  const { branches } = useBranches(user?.companyId);

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>HR User Details</h3>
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
          <label className={style.label}>Assign to Branch</label>
          <select className={style.select} value={form.assignedTo} onChange={(e) => setField('assignedTo', e.target.value)}>
            <option value="">— Select branch —</option>
            {branches.map((b) => (
              <option key={b.id} value={b.name}>{b.name}</option>
            ))}
          </select>
          {branches.length === 0 && (
            <span className={style.hint}>No branches yet — <a href="/company-admin/branches/create">create one first</a></span>
          )}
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
