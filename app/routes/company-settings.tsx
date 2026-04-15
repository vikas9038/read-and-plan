import { CompanyInformationSettings } from '../blocks/company-settings/company-information-settings';
import { PayrollPolicySettings } from '../blocks/company-settings/payroll-policy-settings';
import { LeavePolicySettings } from '../blocks/company-settings/leave-policy-settings';
import { AttendancePolicySettings } from '../blocks/company-settings/attendance-policy-settings';
import { TaxSettings } from '../blocks/company-settings/tax-settings';
import { PayslipBranding } from '../blocks/company-settings/payslip-branding';
import styles from './company-settings.module.css';

export default function CompanySettings() {
  return (
    <div className={styles.root}>
      <div className={styles.header}><h1>Company Settings</h1><p>Configure company policies and preferences</p></div>
      <CompanyInformationSettings />
      <PayrollPolicySettings />
      <LeavePolicySettings />
      <AttendancePolicySettings />
      <TaxSettings />
      <PayslipBranding />
    </div>
  );
}
