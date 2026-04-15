import classnames from 'classnames';
import style from './edit-company-form.module.css';
import type { Company } from '../../hooks/use-companies';

export interface EditCompanyFormProps {
  className?: string;
  form: Partial<Company>;
  errors: Record<string, string>;
  setField: <K extends keyof Company>(field: K, value: Company[K]) => void;
}

const PLANS = ['Starter', 'Professional', 'Enterprise'];
const STATUSES = ['active', 'inactive', 'suspended'];

export function EditCompanyForm({ className, form, errors, setField }: EditCompanyFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.sectionTitle}>Company Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Company Name *</label>
          <input className={classnames(style.input, errors.companyName && style.inputError)} value={form.companyName ?? ''} onChange={(e) => setField('companyName', e.target.value)} placeholder="Company name" />
          {errors.companyName && <span className={style.error}>{errors.companyName}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Legal Name</label>
          <input className={style.input} value={form.legalName ?? ''} onChange={(e) => setField('legalName', e.target.value)} placeholder="Legal name" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Company Code (read-only)</label>
          <input className={classnames(style.input, style.readOnly)} value={form.companyCode ?? ''} readOnly />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Company Email *</label>
          <input className={classnames(style.input, errors.companyEmail && style.inputError)} type="email" value={form.companyEmail ?? ''} onChange={(e) => setField('companyEmail', e.target.value)} placeholder="admin@company.com" />
          {errors.companyEmail && <span className={style.error}>{errors.companyEmail}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Phone</label>
          <input className={style.input} value={form.phone ?? ''} onChange={(e) => setField('phone', e.target.value)} placeholder="+91 XXXXXXXXXX" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>GST Number</label>
          <input className={style.input} value={form.gstNumber ?? ''} onChange={(e) => setField('gstNumber', e.target.value)} placeholder="GST number" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Status</label>
          <select className={style.select} value={form.status ?? 'active'} onChange={(e) => setField('status', e.target.value)}>
            {STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Subscription Plan</label>
          <select className={style.select} value={form.subscriptionPlan ?? 'Starter'} onChange={(e) => setField('subscriptionPlan', e.target.value)}>
            {PLANS.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Website</label>
          <input className={style.input} value={form.website ?? ''} onChange={(e) => setField('website', e.target.value)} placeholder="https://company.com" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Address</label>
          <input className={style.input} value={form.address ?? ''} onChange={(e) => setField('address', e.target.value)} placeholder="Company address" />
        </div>
      </div>
    </div>
  );
}
