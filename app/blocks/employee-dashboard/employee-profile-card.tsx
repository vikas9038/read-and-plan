import { Link } from 'react-router';
import classnames from 'classnames';
import style from './employee-profile-card.module.css';

export interface EmployeeProfileCardProps { className?: string; }

export function EmployeeProfileCard({ className }: EmployeeProfileCardProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.inner}>
        <div className={style.avatar}>RS</div>
        <div className={style.info}>
          <h2>Rahul Sharma</h2>
          <p>Senior Developer · Engineering</p>
          <div className={style.meta}>
            <span className="badge badge-info">EMP001</span>
            <span className="badge badge-success">Active</span>
            <Link to="/employee/profile" className="btn btn-secondary btn-sm">Edit Profile</Link>
          </div>
        </div>
        <div className={style.completion}>
          <div className={style.completionLabel}>Profile Complete</div>
          <div className={style.completionBar}><div className={style.completionFill} style={{ width: '85%' }} /></div>
          <div className={style.completionPct}>85%</div>
        </div>
      </div>
    </div>
  );
}
