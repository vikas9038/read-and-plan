import { TeamForm } from '../blocks/create-team/team-form';
import { FormActions } from '../blocks/create-company/form-actions';
import styles from './create-team.module.css';

export default function CreateTeam() {
  return (
    <div className={styles.root}>
      <div className={styles.header}><h1>Create Team</h1><p>Add a new team to your company</p></div>
      <TeamForm />
      <FormActions cancelHref="/company-admin/teams" submitLabel="Create Team" />
    </div>
  );
}
