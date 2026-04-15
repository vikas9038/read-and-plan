import { Plus, Edit, Trash2 } from 'lucide-react';
import classnames from 'classnames';
import style from './leave-types-section.module.css';

export interface LeaveTypesSectionProps { className?: string; }

const TYPES = [
  { name: 'Casual Leave', days: '12 days/year', paid: true },
  { name: 'Sick Leave', days: '12 days/year', paid: true },
  { name: 'Annual Leave', days: '15 days/year', paid: true },
  { name: 'Unpaid Leave', days: 'Unlimited', paid: false },
  { name: 'Maternity Leave', days: '182 days', paid: true },
  { name: 'Paternity Leave', days: '15 days', paid: true },
];

export function LeaveTypesSection({ className }: LeaveTypesSectionProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h3 className={style.title}>Leave Types</h3>
        <button className="btn btn-primary btn-sm"><Plus size={14} /> Add Type</button>
      </div>
      <div className={style.grid}>
        {TYPES.map((t) => (
          <div key={t.name} className={style.card}>
            <div className={style.cardName}>{t.name}</div>
            <div className={style.cardMeta}>{t.days} · {t.paid ? 'Paid' : 'Unpaid'}</div>
            <div className={style.cardActions}>
              <button className="btn btn-secondary btn-sm"><Edit size={12} /></button>
              <button className="btn btn-danger btn-sm"><Trash2 size={12} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
