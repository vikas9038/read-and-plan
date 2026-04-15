import classnames from 'classnames';
import style from './employment-details-form.module.css';

export interface EmploymentDetailsFormProps { className?: string; }

export function EmploymentDetailsForm({ className }: EmploymentDetailsFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Employment Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Employee Code *</label><input className={style.input} placeholder="EMP001" /></div>
        <div className={style.formGroup}><label className={style.label}>Joining Date *</label><input className={style.input} type="date" /></div>
        <div className={style.formGroup}><label className={style.label}>Department</label><select className={style.select}><option>Select...</option><option>Engineering</option><option>HR</option><option>Finance</option><option>Marketing</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Designation</label><input className={style.input} placeholder="Senior Developer" /></div>
        <div className={style.formGroup}><label className={style.label}>Manager</label><select className={style.select}><option>Select manager...</option><option>Rahul Sharma</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Branch</label><select className={style.select}><option>Select branch...</option><option>Mumbai</option><option>Delhi</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Team</label><select className={style.select}><option>Select team...</option><option>Engineering Team</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Work Type</label><select className={style.select}><option>Onsite</option><option>Remote</option><option>Hybrid</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Employment Type</label><select className={style.select}><option>Permanent</option><option>Contract</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Status</label><select className={style.select}><option>Active</option><option>Inactive</option></select></div>
      </div>
    </div>
  );
}
