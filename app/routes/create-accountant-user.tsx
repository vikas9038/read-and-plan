import { useCreateAccountantUser } from '../hooks/use-create-accountant-user';
import { AccountantUserForm } from '../blocks/create-accountant-user/accountant-user-form';
import { FormActions } from '../blocks/create-company/form-actions';
import styles from './create-accountant-user.module.css';

export default function CreateAccountantUser() {
  const hook = useCreateAccountantUser();
  return (
    <form className={styles.root} onSubmit={hook.handleSubmit} noValidate>
      <div className={styles.header}>
        <h1>Create Accountant</h1>
        <p>Add a new accountant user to your company</p>
      </div>
      <AccountantUserForm form={hook.form} errors={hook.errors} setField={hook.setField} />
      {hook.submitError && <p className={styles.error}>{hook.submitError}</p>}
      <FormActions cancelHref="/company-admin/accountants" submitLabel={hook.loading ? 'Creating...' : 'Create Accountant'} />
    </form>
  );
}
