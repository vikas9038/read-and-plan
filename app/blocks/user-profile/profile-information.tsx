import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './profile-information.module.css';
import { useCurrentUser } from '../../hooks/use-role';
import { ROLE_LABELS } from '../../data/mock';

export interface ProfileInformationProps { className?: string; }

export function ProfileInformation({ className }: ProfileInformationProps) {
  const user = useCurrentUser();
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <div className={style.avatar}>{user.avatar}</div>
        <div className={style.avatarInfo}>
          <h2>{user.name}</h2>
          <p>{ROLE_LABELS[user.role]} · {user.email}</p>
        </div>
      </div>
      <h3 className={style.title}>Profile Information</h3>
      <div className={style.grid}>
        <div className={style.formGroup}><label className={style.label}>Full Name</label><input className={style.input} defaultValue={user.name} /></div>
        <div className={style.formGroup}><label className={style.label}>Email</label><input className={style.input} defaultValue={user.email} /></div>
        <div className={style.formGroup}><label className={style.label}>Phone</label><input className={style.input} placeholder="+91 9876543210" /></div>
        <div className={style.formGroup}><label className={style.label}>Role</label><input className={style.input} defaultValue={ROLE_LABELS[user.role]} readOnly style={{ opacity: 0.6, cursor: 'not-allowed' }} /></div>
      </div>
      <div className={style.saveBtn}><button className="btn btn-primary"><Save size={16} /> Save Changes</button></div>
    </div>
  );
}
