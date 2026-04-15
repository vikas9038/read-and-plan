import classnames from 'classnames';
import style from './emergency-contact-form.module.css';

export interface EmergencyContactFormProps { className?: string; }

export function EmergencyContactForm({ className }: EmergencyContactFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Emergency Contact</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Contact Name</label><input className={style.input} placeholder="Parent/Spouse name" /></div>
        <div className={style.formGroup}><label className={style.label}>Relationship</label><input className={style.input} placeholder="Father, Mother, Spouse" /></div>
        <div className={style.formGroup}><label className={style.label}>Phone</label><input className={style.input} type="tel" placeholder="+91 9876543200" /></div>
        <div className={style.formGroup}><label className={style.label}>Email</label><input className={style.input} type="email" placeholder="contact@example.com" /></div>
      </div>
    </div>
  );
}
