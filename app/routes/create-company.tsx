import { CompanyDetailsForm } from '../blocks/create-company/company-details-form';
import { CompanyAdminAccountForm } from '../blocks/create-company/company-admin-account-form';
import { FormActions } from '../blocks/create-company/form-actions';
import styles from './create-company.module.css';

export default function CreateCompany() {
  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <h1>Create Company</h1>
        <p>Set up a new company and assign a Company Admin</p>
      </div>
      <CompanyDetailsForm />
      <CompanyAdminAccountForm />
      <FormActions />
    </div>
  );
}
