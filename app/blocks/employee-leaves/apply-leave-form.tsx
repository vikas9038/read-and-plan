import { Send } from 'lucide-react';
import classnames from 'classnames';
import style from './apply-leave-form.module.css';

export interface ApplyLeaveFormProps { className?: string; }

export function ApplyLeaveForm({ className }: ApplyLeaveFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Apply for Leave</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Leave Type *</label><select className={style.select}><option>Casual Leave</option><option>Sick Leave</option><option>Annual Leave</option><option>Unpaid Leave</option></select></div>
        <div className={style.formGroup}><label className={style.label}>From Date *</label><input className={style.input} type="date" /></div>
        <div className={style.formGroup}><label className={style.label}>To Date *</label><input className={style.input} type="date" /></div>
        <div className={classnames(style.formGroup)} style={{ gridColumn: '1/-1' }}><label className={style.label}>Reason *</label><textarea className={style.textarea} placeholder="Enter reason for leave..." /></div>
      </div>
      <div className={style.actions}>
        <button className="btn btn-secondary">Cancel</button>
        <button className="btn btn-primary"><Send size={16} /> Submit Request</button>
      </div>
    </div>
  );
}
