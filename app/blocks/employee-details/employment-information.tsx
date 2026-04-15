import classnames from 'classnames';
import style from './employment-information.module.css';

export interface EmploymentInformationProps { className?: string; }

const FIELDS = [
  { label: 'Department', value: 'Engineering' },
  { label: 'Designation', value: 'Senior Developer' },
  { label: 'Manager', value: 'Tech Lead' },
  { label: 'Branch', value: 'Mumbai' },
  { label: 'Team', value: 'Engineering Team' },
  { label: 'Joining Date', value: 'March 15, 2022' },
  { label: 'Employment Type', value: 'Permanent' },
  { label: 'Work Type', value: 'Hybrid' },
];

export function EmploymentInformation({ className }: EmploymentInformationProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Employment Information</h3>
      <div className={style.grid}>
        {FIELDS.map((f) => (
          <div key={f.label} className={style.field}>
            <span className={style.fieldLabel}>{f.label}</span>
            <span className={style.fieldValue}>{f.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
