import { useCreateHrUser } from '../hooks/use-create-hr-user';
import { HrUserForm } from '../blocks/create-hr-user/hr-user-form';
import { FormActions } from '../blocks/create-company/form-actions';
import styles from './create-hr-user.module.css';

export default function CreateHrUser() {
  const hook = useCreateHrUser();
  return (
    <form className={styles.root} onSubmit={hook.handleSubmit} noValidate>
      <div className={styles.header}>
        <h1>Create HR User</h1>
        <p>Add a new HR user to your company</p>
      </div>
      <HrUserForm form={hook.form} errors={hook.errors} setField={hook.setField} />
      {hook.submitError && <p className={styles.error}>{hook.submitError}</p>}
      <FormActions cancelHref="/company-admin/hr" submitLabel={hook.loading ? 'Creating...' : 'Create HR User'} />
    </form>
  );
}
