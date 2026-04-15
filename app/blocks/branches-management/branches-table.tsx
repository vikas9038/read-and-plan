import { Edit, Trash2 } from 'lucide-react';
import classnames from 'classnames';
import style from './branches-table.module.css';

export interface BranchesTableProps { className?: string; }

const BRANCHES = [
  { name: 'Mumbai HQ', code: 'MUM001', location: 'Mumbai, MH', address: 'Andheri East, Mumbai 400069', employees: 150 },
  { name: 'Delhi Office', code: 'DEL001', location: 'New Delhi, DL', address: 'Connaught Place, Delhi 110001', employees: 65 },
  { name: 'Bangalore Office', code: 'BLR001', location: 'Bangalore, KA', address: 'Whitefield, Bangalore 560066', employees: 35 },
];

export function BranchesTable({ className }: BranchesTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Branch Name</th><th>Code</th><th>Location</th><th>Address</th><th>Employees</th><th>Actions</th></tr></thead>
          <tbody>
            {BRANCHES.map((b) => (
              <tr key={b.code}>
                <td>{b.name}</td><td>{b.code}</td><td>{b.location}</td><td>{b.address}</td><td>{b.employees}</td>
                <td><div className={style.actions}>
                  <button className={style.actionBtn}><Edit /></button>
                  <button className={classnames(style.actionBtn, style.dangerBtn)}><Trash2 /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
