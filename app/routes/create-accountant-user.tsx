import { AccountantUserForm } from '../blocks/create-accountant-user/accountant-user-form';
import { FormActions } from '../blocks/create-company/form-actions';
import styles from './create-accountant-user.module.css';

export default function CreateAccountantUser() {
  return (
    <div className={styles.root}>
      <div className={styles.header}><h1>Create Accountant</h1><p>Add a new accountant user to your company</p></div>
      <AccountantUserForm />
      <FormActions cancelHref="/company-admin/accountants" submitLabel="Create Accountant" />
    </div>
  );
}
