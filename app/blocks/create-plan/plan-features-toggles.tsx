import { useState } from 'react';
import classnames from 'classnames';
import style from './plan-features-toggles.module.css';

export interface PlanFeaturesTogglesProps {
  className?: string;
  defaultEnabled?: string[];
}

const FEATURES = [
  'Payroll Management', 'Employee Management', 'Attendance', 'Leave Management',
  'Payslip Generation', 'PDF Export', 'Department Management', 'HR Panel',
  'Accountant Panel', 'Employee Self Service', 'Billing & Invoicing',
  'Razorpay Integration', 'Reports & Analytics', 'Audit Logs', 'Notifications',
  'Document Management', 'API Access', 'Custom Branding', 'Multi-Branch Support',
  'Priority Support',
];

export function PlanFeaturesToggles({ className, defaultEnabled = FEATURES.slice(0, 12) }: PlanFeaturesTogglesProps) {
  const [enabled, setEnabled] = useState<Set<string>>(new Set(defaultEnabled));

  const toggle = (f: string) =>
    setEnabled((prev) => {
      const next = new Set(prev);
      next.has(f) ? next.delete(f) : next.add(f);
      return next;
    });

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Feature Toggles</h3>
      <div className={style.grid}>
        {FEATURES.map((f) => (
          <label key={f} className={style.toggle}>
            <input type="checkbox" checked={enabled.has(f)} onChange={() => toggle(f)} />
            <span className={style.toggleLabel}>{f}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
