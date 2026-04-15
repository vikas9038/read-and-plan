import classnames from 'classnames';
import style from './employment-details-form.module.css';
import type { EmployeeFormData } from '../../hooks/use-create-employee';
import { useDepartments } from '../../hooks/use-departments';
import { useBranches } from '../../hooks/use-branches';
import { useTeams } from '../../hooks/use-teams';
import { useAuth } from '../../hooks/use-auth';

export interface EmploymentDetailsFormProps {
  className?: string;
  form: EmployeeFormData;
  errors: Partial<Record<keyof EmployeeFormData, string>>;
  setField: (field: keyof EmployeeFormData, value: string) => void;
}

export function EmploymentDetailsForm({ className, form, errors, setField }: EmploymentDetailsFormProps) {
  const { user } = useAuth();
  const { departments } = useDepartments(user?.companyId);
  const { branches } = useBranches(user?.companyId);
  const { teams } = useTeams(user?.companyId);

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Employment Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Employee Code *</label>
          <input className={classnames(style.input, errors.code && style.inputError)} value={form.code} onChange={(e) => setField('code', e.target.value)} placeholder="e.g. EMP001" />
          {errors.code && <span className={style.error}>{errors.code}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Joining Date *</label>
          <input className={classnames(style.input, errors.joining && style.inputError)} type="date" value={form.joining} onChange={(e) => setField('joining', e.target.value)} />
          {errors.joining && <span className={style.error}>{errors.joining}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Department</label>
          <select className={style.select} value={form.dept} onChange={(e) => setField('dept', e.target.value)}>
            <option value="">— Select department —</option>
            {departments.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Designation</label>
          <input className={style.input} value={form.designation} onChange={(e) => setField('designation', e.target.value)} placeholder="Job title" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Manager</label>
          <input className={style.input} value={form.manager} onChange={(e) => setField('manager', e.target.value)} placeholder="Manager name" />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Branch</label>
          <select className={style.select} value={form.branch} onChange={(e) => setField('branch', e.target.value)}>
            <option value="">— Select branch —</option>
            {branches.map((b) => <option key={b.id} value={b.name}>{b.name}</option>)}
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Team</label>
          <select className={style.select} value={form.team} onChange={(e) => setField('team', e.target.value)}>
            <option value="">— Select team —</option>
            {teams.map((t) => <option key={t.id} value={t.name}>{t.name}</option>)}
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Work Type</label>
          <select className={style.select} value={form.workType} onChange={(e) => setField('workType', e.target.value)}>
            <option>Onsite</option><option>Remote</option><option>Hybrid</option>
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Employment Type</label>
          <select className={style.select} value={form.employmentType} onChange={(e) => setField('employmentType', e.target.value)}>
            <option>Permanent</option><option>Contract</option>
          </select>
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Status</label>
          <select className={style.select} value={form.status} onChange={(e) => setField('status', e.target.value)}>
            <option value="active">Active</option><option value="inactive">Inactive</option>
          </select>
        </div>
      </div>
    </div>
  );
}
