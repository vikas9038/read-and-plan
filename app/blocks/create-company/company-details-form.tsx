import classnames from 'classnames';
import style from './company-details-form.module.css';
import type { CompanyFormData } from '../../hooks/use-create-company';

export interface CompanyDetailsFormProps {
  className?: string;
  form: CompanyFormData;
  errors: Partial<Record<keyof CompanyFormData, string>>;
  setField: (field: keyof CompanyFormData, value: string) => void;
}

export function CompanyDetailsForm({ className, form, errors, setField }: CompanyDetailsFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.sectionTitle}>Company Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Company Name *</label>
          <input
            className={classnames(style.input, errors.companyName && style.inputError)}
            type="text"
            placeholder="TechCorp Pvt Ltd"
            value={form.companyName}
            onChange={(e) => setField('companyName', e.target.value)}
          />
          {errors.companyName && <span className={style.errorText}>{errors.companyName}</span>}
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Legal Name *</label>
          <input
            className={classnames(style.input, errors.legalName && style.inputError)}
            type="text"
            placeholder="TechCorp Private Limited"
            value={form.legalName}
            onChange={(e) => setField('legalName', e.target.value)}
          />
          {errors.legalName && <span className={style.errorText}>{errors.legalName}</span>}
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Company Code *</label>
          <input
            className={classnames(style.input, errors.companyCode && style.inputError)}
            type="text"
            placeholder="TECH001"
            value={form.companyCode}
            onChange={(e) => setField('companyCode', e.target.value)}
          />
          {errors.companyCode && <span className={style.errorText}>{errors.companyCode}</span>}
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Registration Number</label>
          <input
            className={style.input}
            type="text"
            placeholder="U12345MH2020PTC123456"
            value={form.registrationNumber}
            onChange={(e) => setField('registrationNumber', e.target.value)}
          />
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>PAN</label>
          <input
            className={style.input}
            type="text"
            placeholder="AAACT2727Q"
            value={form.pan}
            onChange={(e) => setField('pan', e.target.value)}
          />
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>TAN</label>
          <input
            className={style.input}
            type="text"
            placeholder="PNET00097D"
            value={form.tan}
            onChange={(e) => setField('tan', e.target.value)}
          />
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>GST Number</label>
          <input
            className={style.input}
            type="text"
            placeholder="27AAACT2727Q1ZP"
            value={form.gstNumber}
            onChange={(e) => setField('gstNumber', e.target.value)}
          />
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Company Email *</label>
          <input
            className={classnames(style.input, errors.companyEmail && style.inputError)}
            type="email"
            placeholder="admin@techcorp.com"
            value={form.companyEmail}
            onChange={(e) => setField('companyEmail', e.target.value)}
          />
          {errors.companyEmail && <span className={style.errorText}>{errors.companyEmail}</span>}
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Phone *</label>
          <input
            className={classnames(style.input, errors.phone && style.inputError)}
            type="tel"
            placeholder="+91 9876543210"
            value={form.phone}
            onChange={(e) => setField('phone', e.target.value)}
          />
          {errors.phone && <span className={style.errorText}>{errors.phone}</span>}
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Website</label>
          <input
            className={style.input}
            type="url"
            placeholder="https://techcorp.com"
            value={form.website}
            onChange={(e) => setField('website', e.target.value)}
          />
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Subscription Plan</label>
          <select
            className={style.select}
            value={form.subscriptionPlan}
            onChange={(e) => setField('subscriptionPlan', e.target.value)}
          >
            <option>Starter</option>
            <option>Professional</option>
            <option>Enterprise</option>
          </select>
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Status</label>
          <select
            className={style.select}
            value={form.status}
            onChange={(e) => setField('status', e.target.value)}
          >
            <option>Active</option>
            <option>Inactive</option>
            <option>Trial</option>
          </select>
        </div>

        <div className={style.formGroup}>
          <label className={style.label}>Timezone</label>
          <select
            className={style.select}
            value={form.timezone}
            onChange={(e) => setField('timezone', e.target.value)}
          >
            <option>Asia/Kolkata (IST)</option>
            <option>UTC</option>
            <option>America/New_York</option>
          </select>
        </div>

        <div className={classnames(style.formGroup, style.fullWidth)}>
          <label className={style.label}>Address</label>
          <textarea
            className={style.textarea}
            placeholder="Street address, city, state, country"
            value={form.address}
            onChange={(e) => setField('address', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
