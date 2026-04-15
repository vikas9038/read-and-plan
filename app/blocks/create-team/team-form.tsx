import classnames from 'classnames';
import style from './team-form.module.css';

export interface TeamFormProps { className?: string; }

export function TeamForm({ className }: TeamFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Team Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Team Name *</label><input className={style.input} placeholder="Engineering Team" /></div>
        <div className={style.formGroup}><label className={style.label}>Team Code *</label><input className={style.input} placeholder="ENG-T1" /></div>
        <div className={style.formGroup}><label className={style.label}>Assigned HR *</label><select className={style.select}><option>Select HR...</option><option>Anita Singh</option><option>Raj Verma</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Branch</label><select className={style.select}><option>Select branch...</option><option>Mumbai HQ</option><option>Delhi Office</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Description</label><input className={style.input} placeholder="Team description" /></div>
      </div>
    </div>
  );
}
