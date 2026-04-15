import { PlanDetailsForm } from '../blocks/create-plan/plan-details-form';
import { PlanLimitsForm } from '../blocks/create-plan/plan-limits-form';
import { PlanFeaturesToggles } from '../blocks/create-plan/plan-features-toggles';
import { FormActions } from '../blocks/create-company/form-actions';
import styles from './create-plan.module.css';

export default function CreatePlan() {
  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <h1>Create Plan</h1>
        <p>Configure a new subscription plan with pricing and features</p>
      </div>
      <PlanDetailsForm />
      <PlanLimitsForm />
      <PlanFeaturesToggles />
      <FormActions cancelHref="/super-admin/plans" submitLabel="Create Plan" />
    </div>
  );
}
