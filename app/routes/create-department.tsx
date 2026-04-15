import { useCreateDepartment } from '../hooks/use-create-department';
import { DepartmentForm } from '../blocks/create-department/department-form';
import { FormActions } from '../blocks/create-company/form-actions';
import styles from './create-department.module.css';

export default function CreateDepartment() {
  const hook = useCreateDepartment();
  return (
    <form className={styles.root} onSubmit={hook.handleSubmit} noValidate>
      <div className={styles.header}>
        <h1>Create Department</h1>
        <p>Add a new department to your company</p>
      </div>
      <DepartmentForm form={hook.form} errors={hook.errors} setField={hook.setField} />
      <FormActions cancelHref="/company-admin/departments" submitLabel={hook.loading ? 'Creating...' : 'Create Department'} />
    </form>
  );
}
