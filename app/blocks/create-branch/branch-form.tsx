import classnames from 'classnames';
import style from './branch-form.module.css';

export interface BranchFormProps { className?: string; }

export function BranchForm({ className }: BranchFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Branch Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Branch Name *</label><input className={style.input} placeholder="Mumbai HQ" /></div>
        <div className={style.formGroup}><label className={style.label}>Branch Code *</label><input className={style.input} placeholder="MUM001" /></div>
        <div className={style.formGroup}><label className={style.label}>Address Line 1</label><input className={style.input} placeholder="Street address" /></div>
        <div className={style.formGroup}><label className={style.label}>Address Line 2</label><input className={style.input} placeholder="Area, landmark" /></div>
        <div className={style.formGroup}><label className={style.label}>City</label><input className={style.input} placeholder="Mumbai" /></div>
        <div className={style.formGroup}><label className={style.label}>State</label><input className={style.input} placeholder="Maharashtra" /></div>
        <div className={style.formGroup}><label className={style.label}>Country</label><input className={style.input} placeholder="India" /></div>
        <div className={style.formGroup}><label className={style.label}>Pincode</label><input className={style.input} placeholder="400069" /></div>
        <div className={style.formGroup}><label className={style.label}>Phone</label><input className={style.input} placeholder="+91 22 1234 5678" /></div>
      </div>
    </div>
  );
}
