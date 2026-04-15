import classnames from 'classnames';
import style from './edit-company-form.module.css';

export interface EditCompanyFormProps {
  className?: string;
  companyId?: string;
}

export function EditCompanyForm({ className, companyId }: EditCompanyFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.sectionTitle}>Edit Company Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Company Name *</label>
          <input className={style.input} defaultValue="TechCorp Pvt Ltd" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Legal Name *</label>
          <input className={style.input} defaultValue="TechCorp Private Limited" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Company Code (read-only)</label>
          <input className={classnames(style.input, style.readOnly)} defaultValue="TECH001" readOnly />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Company Email *</label>
          <input className={style.input} type="email" defaultValue="admin@techcorp.com" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Phone *</label>
          <input className={style.input} defaultValue="+91 9876543210" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>GST Number</label>
          <input className={style.input} defaultValue="27AAACT2727Q1ZP" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Status</label>
          <select className={style.select}>
            <option selected>Active</option>
            <option>Inactive</option>
            <option>Suspended</option>
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Subscription Plan</label>
          <select className={style.select}>
            <option>Starter</option>
            <option selected>Professional</option>
            <option>Enterprise</option>
          </select>
        </div>
      </div>
    </div>
  );
}
