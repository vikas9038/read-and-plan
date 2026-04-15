import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './attendance-policy-settings.module.css';

export interface AttendancePolicySettingsProps { className?: string; }

export function AttendancePolicySettings({ className }: AttendancePolicySettingsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Attendance Policy</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Working Days / Week</label><select className={style.select}><option>5 Days (Mon-Fri)</option><option>6 Days (Mon-Sat)</option></select></div>
        <div className={style.formGroup}><label className={style.label}>Office Hours Start</label><input className={style.input} type="time" defaultValue="09:00" /></div>
        <div className={style.formGroup}><label className={style.label}>Office Hours End</label><input className={style.input} type="time" defaultValue="18:00" /></div>
        <div className={style.formGroup}><label className={style.label}>Late Threshold (minutes)</label><input className={style.input} type="number" defaultValue="15" /></div>
      </div>
      <div className={style.saveBtn}><button className="btn btn-primary"><Save size={16} /> Save Policy</button></div>
    </div>
  );
}
