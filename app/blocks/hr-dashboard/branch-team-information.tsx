import classnames from 'classnames';
import style from './branch-team-information.module.css';

export interface BranchTeamInformationProps { className?: string; }

export function BranchTeamInformation({ className }: BranchTeamInformationProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>My Scope</h3>
      <div className={style.info}>
        <div className={style.field}><span className={style.fieldLabel}>Assigned To</span><span className={style.fieldValue}>Engineering Team</span></div>
        <div className={style.field}><span className={style.fieldLabel}>Branch</span><span className={style.fieldValue}>Mumbai HQ</span></div>
        <div className={style.field}><span className={style.fieldLabel}>Total Employees</span><span className={style.fieldValue}>45</span></div>
        <div className={style.field}><span className={style.fieldLabel}>My Role</span><span className={style.fieldValue}>HR Manager</span></div>
      </div>
    </div>
  );
}
