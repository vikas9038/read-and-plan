import classnames from 'classnames';
import style from './emergency-contact-form.module.css';
import type { EmployeeFormData } from '../../hooks/use-create-employee';

export interface EmergencyContactFormProps {
  className?: string;
  form: EmployeeFormData;
  setField: (field: keyof EmployeeFormData, value: string) => void;
}

export function EmergencyContactForm({ className, form, setField }: EmergencyContactFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Emergency Contact</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Contact Name</label><input className={style.input} value={form.emergencyContact} onChange={(e) => setField('emergencyContact', e.target.value)} placeholder="Contact name" /></div>
        <div className={style.formGroup}><label className={style.label}>Relationship</label><input className={style.input} value={form.emergencyRelation} onChange={(e) => setField('emergencyRelation', e.target.value)} placeholder="Father, Mother, Spouse..." /></div>
        <div className={style.formGroup}><label className={style.label}>Phone</label><input className={style.input} type="tel" value={form.emergencyPhone} onChange={(e) => setField('emergencyPhone', e.target.value)} placeholder="Phone number" /></div>
        <div className={style.formGroup}><label className={style.label}>Email</label><input className={style.input} type="email" value={form.emergencyEmail} onChange={(e) => setField('emergencyEmail', e.target.value)} placeholder="Email address" /></div>
      </div>
    </div>
  );
}
