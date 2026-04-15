import { AlertCircle } from 'lucide-react';
import { CompanyDetailsForm } from '../blocks/create-company/company-details-form';
import { CompanyAdminAccountForm } from '../blocks/create-company/company-admin-account-form';
import { FormActions } from '../blocks/create-company/form-actions';
import { useCreateCompany } from '../hooks/use-create-company';
import styles from './create-company.module.css';

export default function CreateCompany() {
  const { form, errors, loading, submitError, setField, handleSubmit } = useCreateCompany();

  return (
    <form className={styles.root} onSubmit={handleSubmit} noValidate>
      <div className={styles.header}>
        <h1>Create Company</h1>
        <p>Set up a new company and assign a Company Admin</p>
      </div>

      {submitError && (
        <div className={styles.errorAlert}>
          <AlertCircle size={16} />
          {submitError}
        </div>
      )}

      <CompanyDetailsForm form={form} errors={errors} setField={setField} />
      <CompanyAdminAccountForm form={form} errors={errors} setField={setField} />
      <FormActions loading={loading} />
    </form>
  );
}
