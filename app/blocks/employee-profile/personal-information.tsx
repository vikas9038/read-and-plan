import classnames from 'classnames';
import style from './personal-information.module.css';

export interface PersonalInformationProps { className?: string; }

const FIELDS = [
  { label: 'Date of Birth', value: 'January 15, 1992' },
  { label: 'Gender', value: 'Male' },
  { label: 'City', value: 'Mumbai' },
  { label: 'State', value: 'Maharashtra' },
  { label: 'Country', value: 'India' },
  { label: 'Pincode', value: '400069' },
  { label: 'Emergency Contact', value: 'Suresh Sharma' },
  { label: 'Relationship', value: 'Father' },
];

export function PersonalInformation({ className }: PersonalInformationProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Personal Information</h3>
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
