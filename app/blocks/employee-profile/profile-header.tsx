import { Edit } from 'lucide-react';
import classnames from 'classnames';
import style from './profile-header.module.css';

export interface ProfileHeaderProps { className?: string; }

export function ProfileHeader({ className }: ProfileHeaderProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.inner}>
        <div className={style.avatar}>RS</div>
        <div className={style.info}>
          <h2>Rahul Sharma</h2>
          <p>rahul@techcorp.com · +91 9876543240</p>
        </div>
        <div className={style.actions}><button className="btn btn-secondary"><Edit size={16} /> Edit Profile</button></div>
      </div>
    </div>
  );
}
