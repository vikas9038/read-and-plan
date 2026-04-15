import { useState } from 'react';
import { Plus, Edit, Trash2, X, Check } from 'lucide-react';
import classnames from 'classnames';
import style from './leave-types-section.module.css';
import { useLeaveTypes } from '../../hooks/use-leaves';
import { useAuth } from '../../hooks/use-auth';

export interface LeaveTypesSectionProps { className?: string; }

export function LeaveTypesSection({ className }: LeaveTypesSectionProps) {
  const { user } = useAuth();
  const { types, addType, removeType } = useLeaveTypes(user?.companyId);
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDays, setNewDays] = useState('');
  const [newPaid, setNewPaid] = useState(true);

  function handleAdd() {
    if (!newName.trim()) return;
    addType({
      id: `lt_${Date.now()}`,
      name: newName,
      daysPerYear: newDays || 'Unlimited',
      paid: newPaid,
      companyId: user?.companyId ?? '',
    });
    setNewName('');
    setNewDays('');
    setNewPaid(true);
    setAdding(false);
  }

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h3 className={style.title}>Leave Types</h3>
        <button className="btn btn-primary btn-sm" onClick={() => setAdding(true)} type="button">
          <Plus size={14} /> Add Type
        </button>
      </div>
      {adding && (
        <div className={style.addRow}>
          <input className={style.addInput} placeholder="Leave type name" value={newName} onChange={(e) => setNewName(e.target.value)} />
          <input className={style.addInput} placeholder="Days per year" value={newDays} onChange={(e) => setNewDays(e.target.value)} />
          <label className={style.addCheck}>
            <input type="checkbox" checked={newPaid} onChange={(e) => setNewPaid(e.target.checked)} /> Paid
          </label>
          <button className="btn btn-primary btn-sm" onClick={handleAdd} type="button"><Check size={12} /></button>
          <button className="btn btn-secondary btn-sm" onClick={() => setAdding(false)} type="button"><X size={12} /></button>
        </div>
      )}
      <div className={style.grid}>
        {types.map((t) => (
          <div key={t.id} className={style.card}>
            <div className={style.cardName}>{t.name}</div>
            <div className={style.cardMeta}>{t.daysPerYear} days/year &middot; {t.paid ? 'Paid' : 'Unpaid'}</div>
            <div className={style.cardActions}>
              <button className="btn btn-danger btn-sm" onClick={() => removeType(t.id)} type="button"><Trash2 size={12} /></button>
            </div>
          </div>
        ))}
        {types.length === 0 && <p className={style.empty}>No leave types configured.</p>}
      </div>
    </div>
  );
}
