import { useParams } from 'react-router';
import { EditPlanForm } from '../blocks/edit-plan/edit-plan-form';
import { FormActions } from '../blocks/create-company/form-actions';
import styles from './edit-plan.module.css';

export default function EditPlan() {
  const { planId } = useParams();
  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <h1>Edit Plan</h1>
        <p>Update plan details, pricing, and features</p>
      </div>
      <EditPlanForm planId={planId} />
      <FormActions cancelHref="/super-admin/plans" submitLabel="Save Changes" />
    </div>
  );
}
