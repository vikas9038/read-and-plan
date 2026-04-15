import classnames from 'classnames';
import { PlanDetailsForm } from '../create-plan/plan-details-form';
import { PlanLimitsForm } from '../create-plan/plan-limits-form';
import { PlanFeaturesToggles } from '../create-plan/plan-features-toggles';
import style from './edit-plan-form.module.css';

export interface EditPlanFormProps {
  className?: string;
  planId?: string;
}

export function EditPlanForm({ className, planId }: EditPlanFormProps) {
  return (
    <div className={classnames(style.root, className)}>
      <PlanDetailsForm defaultValues={{ name: 'Enterprise', code: 'ENTERPRISE', monthlyPrice: '29999', yearlyPrice: '299999' }} />
      <PlanLimitsForm defaultValues={{ maxEmployees: '500', trialDays: '14', graceDays: '7' }} />
      <PlanFeaturesToggles />
    </div>
  );
}
