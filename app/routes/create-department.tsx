import { DepartmentForm } from '../blocks/create-department/department-form';
import { FormActions } from '../blocks/create-company/form-actions';
import styles from './create-department.module.css';

export default function CreateDepartment() {
  return (
    <div className={styles.root}>
      <div className={styles.header}><h1>Create Department</h1><p>Add a new department to your company</p></div>
      <DepartmentForm />
      <FormActions cancelHref="/company-admin/departments" submitLabel="Create Department" />
    </div>
  );
}
