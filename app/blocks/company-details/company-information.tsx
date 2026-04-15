import classnames from 'classnames';
import style from './company-information.module.css';

export interface CompanyInformationProps {
  className?: string;
  companyId?: string;
}

export function CompanyInformation({ className, companyId }: CompanyInformationProps) {
  const fields = [
    { label: 'Company Name', value: '—' },
    { label: 'Legal Name', value: '—' },
    { label: 'Company Code', value: '—' },
    { label: 'Registration', value: '—' },
    { label: 'PAN', value: '—' },
    { label: 'TAN', value: '—' },
    { label: 'GST', value: '—' },
    { label: 'Email', value: '—' },
    { label: 'Phone', value: '—' },
    { label: 'Website', value: '—' },
    { label: 'Timezone', value: '—' },
    { label: 'Address', value: '—' },
  ];

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Company Information</h3>
      <div className={style.grid}>
        {fields.map((f) => (
          <div key={f.label} className={style.field}>
            <span className={style.fieldLabel}>{f.label}</span>
            <span className={style.fieldValue}>{f.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
