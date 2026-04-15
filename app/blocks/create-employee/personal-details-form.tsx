import classnames from 'classnames';
import style from './personal-details-form.module.css';

export interface PersonalDetailsFormProps { className?: string; }

export function PersonalDetailsForm({ className }: PersonalDetailsFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Personal Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Full Name *</label><input className={style.input} placeholder="Rahul Sharma" /></div>
        <div className={style.formGroup}><label className={style.label}>Email *</label><input className={style.input} type="email" placeholder="rahul@techcorp.com" /></div>
        <div className={style.formGroup}><label className={style.label}>Phone *</label><input className={style.input} type="tel" placeholder="+91 9876543240" /></div>
        <div className={style.formGroup}><label className={style.label}>Date of Birth</label><input className={style.input} type="date" /></div>
        <div className={style.formGroup}><label className={style.label}>Gender</label><select className={style.select}><option>Male</option><option>Female</option><option>Other</option></select></div>
        <div className={style.formGroup}><label className={style.label}>City</label><input className={style.input} placeholder="Mumbai" /></div>
        <div className={style.formGroup}><label className={style.label}>State</label><input className={style.input} placeholder="Maharashtra" /></div>
        <div className={style.formGroup}><label className={style.label}>Country</label><input className={style.input} placeholder="India" /></div>
        <div className={style.formGroup}><label className={style.label}>Pincode</label><input className={style.input} placeholder="400069" /></div>
        <div className={style.formGroup}><label className={style.label}>Address</label><input className={style.input} placeholder="Street, area" /></div>
      </div>
    </div>
  );
}
