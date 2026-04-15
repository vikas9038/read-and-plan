import classnames from 'classnames';
import style from './company-information.module.css';

export interface CompanyInformationProps {
  className?: string;
  companyId?: string;
}

export function CompanyInformation({ className, companyId }: CompanyInformationProps) {
  const company = {
    name: 'TechCorp Pvt Ltd', legalName: 'TechCorp Private Limited', code: 'TECH001',
    registration: 'U12345MH2020PTC123456', pan: 'AAACT2727Q', tan: 'PNET00097D',
    gst: '27AAACT2727Q1ZP', email: 'admin@techcorp.com', phone: '+91 9876543210',
    website: 'https://techcorp.com', address: '5th Floor, Tech Tower, Andheri East, Mumbai, Maharashtra - 400069',
    timezone: 'Asia/Kolkata (IST)',
  };

  const fields = [
    { label: 'Company Name', value: company.name },
    { label: 'Legal Name', value: company.legalName },
    { label: 'Company Code', value: company.code },
    { label: 'Registration', value: company.registration },
    { label: 'PAN', value: company.pan },
    { label: 'TAN', value: company.tan },
    { label: 'GST', value: company.gst },
    { label: 'Email', value: company.email },
    { label: 'Phone', value: company.phone },
    { label: 'Website', value: company.website },
    { label: 'Timezone', value: company.timezone },
    { label: 'Address', value: company.address },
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
