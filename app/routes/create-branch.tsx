import { BranchForm } from '../blocks/create-branch/branch-form';
import { FormActions } from '../blocks/create-company/form-actions';
import styles from './create-branch.module.css';

export default function CreateBranch() {
  return (
    <div className={styles.root}>
      <div className={styles.header}><h1>Create Branch</h1><p>Add a new branch to your company</p></div>
      <BranchForm />
      <FormActions cancelHref="/company-admin/branches" submitLabel="Create Branch" />
    </div>
  );
}
