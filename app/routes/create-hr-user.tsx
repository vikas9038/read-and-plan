import { HrUserForm } from '../blocks/create-hr-user/hr-user-form';
import { FormActions } from '../blocks/create-company/form-actions';
import styles from './create-hr-user.module.css';

export default function CreateHrUser() {
  return (
    <div className={styles.root}>
      <div className={styles.header}><h1>Create HR User</h1><p>Add a new HR user to your company</p></div>
      <HrUserForm />
      <FormActions cancelHref="/company-admin/hr" submitLabel="Create HR User" />
    </div>
  );
}
