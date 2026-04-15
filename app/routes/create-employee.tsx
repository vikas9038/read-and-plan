import { PersonalDetailsForm } from '../blocks/create-employee/personal-details-form';
import { EmploymentDetailsForm } from '../blocks/create-employee/employment-details-form';
import { SalaryStructureForm } from '../blocks/create-employee/salary-structure-form';
import { BankDetailsForm } from '../blocks/create-employee/bank-details-form';
import { TaxDetailsForm } from '../blocks/create-employee/tax-details-form';
import { EmergencyContactForm } from '../blocks/create-employee/emergency-contact-form';
import { FormActions } from '../blocks/create-company/form-actions';
import styles from './create-employee.module.css';

export default function CreateEmployee() {
  return (
    <div className={styles.root}>
      <div className={styles.header}><h1>Create Employee</h1><p>Add a new employee with complete profile</p></div>
      <PersonalDetailsForm />
      <EmploymentDetailsForm />
      <SalaryStructureForm />
      <BankDetailsForm />
      <TaxDetailsForm />
      <EmergencyContactForm />
      <FormActions cancelHref="/company-admin/employees" submitLabel="Create Employee" />
    </div>
  );
}
