import { useCreateTeam } from '../hooks/use-create-team';
import { TeamForm } from '../blocks/create-team/team-form';
import { FormActions } from '../blocks/create-company/form-actions';
import styles from './create-team.module.css';

export default function CreateTeam() {
  const hook = useCreateTeam();
  return (
    <form className={styles.root} onSubmit={hook.handleSubmit} noValidate>
      <div className={styles.header}>
        <h1>Create Team</h1>
        <p>Add a new team to your company</p>
      </div>
      <TeamForm form={hook.form} errors={hook.errors} setField={hook.setField} />
      <FormActions cancelHref="/company-admin/teams" submitLabel={hook.loading ? 'Creating...' : 'Create Team'} />
    </form>
  );
}
