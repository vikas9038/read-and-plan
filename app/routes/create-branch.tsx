import { useCreateBranch } from '../hooks/use-create-branch';
import { BranchForm } from '../blocks/create-branch/branch-form';
import { FormActions } from '../blocks/create-company/form-actions';
import styles from './create-branch.module.css';

export default function CreateBranch() {
  const hook = useCreateBranch();
  return (
    <form className={styles.root} onSubmit={hook.handleSubmit} noValidate>
      <div className={styles.header}>
        <h1>Create Branch</h1>
        <p>Add a new branch to your company</p>
      </div>
      <BranchForm form={hook.form} errors={hook.errors} setField={hook.setField} />
      <FormActions cancelHref="/company-admin/branches" submitLabel={hook.loading ? 'Creating...' : 'Create Branch'} />
    </form>
  );
}
