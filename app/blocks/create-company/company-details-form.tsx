import classnames from 'classnames';
import style from './company-details-form.module.css';

export interface CompanyDetailsFormProps {
  className?: string;
}

export function CompanyDetailsForm({ className }: CompanyDetailsFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.sectionTitle}>Company Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Company Name *</label>
          <input className={style.input} type="text" placeholder="TechCorp Pvt Ltd" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Legal Name *</label>
          <input className={style.input} type="text" placeholder="TechCorp Private Limited" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Company Code *</label>
          <input className={style.input} type="text" placeholder="TECH001" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Registration Number</label>
          <input className={style.input} type="text" placeholder="U12345MH2020PTC123456" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>PAN</label>
          <input className={style.input} type="text" placeholder="AAACT2727Q" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>TAN</label>
          <input className={style.input} type="text" placeholder="PNET00097D" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>GST Number</label>
          <input className={style.input} type="text" placeholder="27AAACT2727Q1ZP" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Company Email *</label>
          <input className={style.input} type="email" placeholder="admin@techcorp.com" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Phone *</label>
          <input className={style.input} type="tel" placeholder="+91 9876543210" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Website</label>
          <input className={style.input} type="url" placeholder="https://techcorp.com" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Subscription Plan</label>
          <select className={style.select}>
            <option>Starter</option>
            <option>Professional</option>
            <option>Enterprise</option>
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Status</label>
          <select className={style.select}>
            <option>Active</option>
            <option>Inactive</option>
            <option>Trial</option>
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Timezone</label>
          <select className={style.select}>
            <option>Asia/Kolkata (IST)</option>
            <option>UTC</option>
            <option>America/New_York</option>
          </select>
        </div>
        <div className={classnames(style.formGroup, style.fullWidth)}>
          <label className={style.label}>Address</label>
          <textarea className={style.textarea} placeholder="Street address, city, state, country" />
        </div>
      </div>
    </div>
  );
}
