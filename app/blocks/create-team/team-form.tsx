import classnames from 'classnames';
import style from './team-form.module.css';
import type { TeamFormData } from '../../hooks/use-create-team';
import { useBranches } from '../../hooks/use-branches';
import { useHrUsers } from '../../hooks/use-hr-users';
import { useAuth } from '../../hooks/use-auth';

export interface TeamFormProps {
  className?: string;
  form: TeamFormData;
  errors: Partial<Record<keyof TeamFormData, string>>;
  setField: (field: keyof TeamFormData, value: string) => void;
}

export function TeamForm({ className, form, errors, setField }: TeamFormProps) {
  const { user } = useAuth();
  const { branches } = useBranches(user?.companyId);
  const { users: hrUsers } = useHrUsers(user?.companyId);

  function handleHrChange(hrId: string) {
    const hr = hrUsers.find((h) => h.id === hrId);
    setField('hrId', hrId);
    setField('hrName', hr?.name ?? '');
  }

  function handleBranchChange(branchId: string) {
    const branch = branches.find((b) => b.id === branchId);
    setField('branchId', branchId);
    setField('branchName', branch?.name ?? '');
  }

  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Team Details</h3>
      <div className={style.grid}>
        <div className={style.formGroup}>
          <label className={style.label}>Team Name *</label>
          <input className={classnames(style.input, errors.name && style.inputError)} value={form.name} onChange={(e) => setField('name', e.target.value)} placeholder="e.g. Engineering Team" />
          {errors.name && <span className={style.error}>{errors.name}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Team Code *</label>
          <input className={classnames(style.input, errors.code && style.inputError)} value={form.code} onChange={(e) => setField('code', e.target.value)} placeholder="e.g. ENG-T1" />
          {errors.code && <span className={style.error}>{errors.code}</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Assigned HR</label>
          <select className={style.select} value={form.hrId} onChange={(e) => handleHrChange(e.target.value)}>
            <option value="">— Select HR user —</option>
            {hrUsers.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
          </select>
          {hrUsers.length === 0 && <span className={style.hint}>No HR users yet</span>}
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Branch</label>
          <select className={style.select} value={form.branchId} onChange={(e) => handleBranchChange(e.target.value)}>
            <option value="">— Select branch —</option>
            {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
          {branches.length === 0 && <span className={style.hint}>No branches yet</span>}
        </div>
        <div className={classnames(style.formGroup, style.fullWidth)}>
          <label className={style.label}>Description</label>
          <input className={style.input} value={form.description} onChange={(e) => setField('description', e.target.value)} placeholder="Team description" />
        </div>
      </div>
    </div>
  );
}
