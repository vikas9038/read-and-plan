import { Edit } from 'lucide-react';
import classnames from 'classnames';
import style from './employee-profile-section.module.css';

export interface EmployeeProfileSectionProps { className?: string; employeeId?: string; }

export function EmployeeProfileSection({ className, employeeId }: EmployeeProfileSectionProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <div className={style.avatar}>RS</div>
        <div className={style.info}>
          <h2>Rahul Sharma</h2>
          <p>rahul@techcorp.com · +91 9876543240</p>
          <div className={style.meta}>
            <span className="badge badge-info">EMP001</span>
            <span className="badge badge-success">Active</span>
            <span className="badge badge-neutral">Engineering</span>
          </div>
        </div>
        <div className={style.actions}>
          <button className="btn btn-secondary"><Edit size={16} /> Edit Profile</button>
        </div>
      </div>
    </div>
  );
}
