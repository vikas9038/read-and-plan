import { useCreateEmployee } from '../hooks/use-create-employee';
import { PersonalDetailsForm } from '../blocks/create-employee/personal-details-form';
import { EmploymentDetailsForm } from '../blocks/create-employee/employment-details-form';
import { SalaryStructureForm } from '../blocks/create-employee/salary-structure-form';
import { BankDetailsForm } from '../blocks/create-employee/bank-details-form';
import { TaxDetailsForm } from '../blocks/create-employee/tax-details-form';
import { EmergencyContactForm } from '../blocks/create-employee/emergency-contact-form';
import { FormActions } from '../blocks/create-company/form-actions';
import styles from './create-employee.module.css';

export default function CreateEmployee() {
  const hook = useCreateEmployee();
  return (
    <form className={styles.root} onSubmit={hook.handleSubmit} noValidate>
      <div className={styles.header}>
        <h1>Create Employee</h1>
        <p>Add a new employee with complete profile</p>
      </div>
      <PersonalDetailsForm form={hook.form} errors={hook.errors} setField={hook.setField} />
      <EmploymentDetailsForm form={hook.form} errors={hook.errors} setField={hook.setField} />
      <SalaryStructureForm form={hook.form} setField={hook.setField} />
      <BankDetailsForm form={hook.form} setField={hook.setField} />
      <TaxDetailsForm form={hook.form} setField={hook.setField} />
      <EmergencyContactForm form={hook.form} setField={hook.setField} />
      {hook.submitError && <p className={styles.error}>{hook.submitError}</p>}
      <FormActions cancelHref="/company-admin/employees" submitLabel={hook.loading ? 'Creating...' : 'Create Employee'} />
    </form>
  );
}
