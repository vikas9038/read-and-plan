import classnames from 'classnames';
import style from './personal-details-form.module.css';
import type { EmployeeFormData } from '../../hooks/use-create-employee';

export interface PersonalDetailsFormProps {
  className?: string;
  form: EmployeeFormData;
  errors: Partial<Record<keyof EmployeeFormData, string>>;
  setField: (field: keyof EmployeeFormData, value: string) => void;
}

export function PersonalDetailsForm({ className, form, errors, setField }: PersonalDetailsFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Personal Details</h3>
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
          <label className={style.label}>Phone *</label>
          <input className={classnames(style.input, errors.phone && style.inputError)} type="tel" value={form.phone} onChange={(e) => setField('phone', e.target.value)} placeholder="Phone number" />
          {errors.phone && <span className={style.error}>{errors.phone}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Date of Birth</label>
          <input className={style.input} type="date" value={form.dob} onChange={(e) => setField('dob', e.target.value)} />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Gender</label>
          <select className={style.select} value={form.gender} onChange={(e) => setField('gender', e.target.value)}>
            <option>Male</option><option>Female</option><option>Other</option>
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>City</label>
          <input className={style.input} value={form.city} onChange={(e) => setField('city', e.target.value)} placeholder="City" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>State</label>
          <input className={style.input} value={form.state} onChange={(e) => setField('state', e.target.value)} placeholder="State" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Country</label>
          <input className={style.input} value={form.country} onChange={(e) => setField('country', e.target.value)} placeholder="Country" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Pincode</label>
          <input className={style.input} value={form.pincode} onChange={(e) => setField('pincode', e.target.value)} placeholder="Pincode" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Address</label>
          <input className={style.input} value={form.address} onChange={(e) => setField('address', e.target.value)} placeholder="Street, area" />
        </div>
      </div>
    </div>
  );
}
