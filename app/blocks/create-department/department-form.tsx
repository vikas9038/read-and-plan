import classnames from 'classnames';
import style from './department-form.module.css';

export interface DepartmentFormProps { className?: string; }

export function DepartmentForm({ className }: DepartmentFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Department Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Department Name *</label><input className={style.input} placeholder="Engineering" /></div>
        <div className={style.formGroup}><label className={style.label}>Department Code *</label><input className={style.input} placeholder="ENG" /></div>
        <div className={classnames(style.formGroup, style.fullWidth)}><label className={style.label}>Description</label><textarea className={style.textarea} placeholder="Department description..." /></div>
      </div>
    </div>
  );
}
