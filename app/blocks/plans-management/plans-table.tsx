import { Link } from 'react-router';
import { Eye, Edit, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import classnames from 'classnames';
import style from './plans-table.module.css';

export interface PlansTableProps {
  className?: string;
}

const PLANS = [
  { id: '1', name: 'Starter', code: 'STARTER', type: 'monthly', monthly: '₹2,999', yearly: '₹29,999', employees: '50', status: 'active', companies: 23 },
  { id: '2', name: 'Professional', code: 'PROFESSIONAL', type: 'both', monthly: '₹8,999', yearly: '₹89,999', employees: '200', status: 'active', companies: 45 },
  { id: '3', name: 'Enterprise', code: 'ENTERPRISE', type: 'both', monthly: '₹29,999', yearly: '₹299,999', employees: 'Unlimited', status: 'active', companies: 31 },
  { id: '4', name: 'Basic', code: 'BASIC', type: 'monthly', monthly: '₹999', yearly: '₹9,999', employees: '20', status: 'inactive', companies: 5 },
];

export function PlansTable({ className }: PlansTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Plan Name</th>
              <th>Code</th>
              <th>Type</th>
              <th>Monthly Price</th>
              <th>Yearly Price</th>
              <th>Max Employees</th>
              <th>Status</th>
              <th>Companies</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {PLANS.map((p) => (
              <tr key={p.id}>
                <td className={style.planName}>{p.name}</td>
                <td>{p.code}</td>
                <td>{p.type}</td>
                <td>{p.monthly}</td>
                <td>{p.yearly}</td>
                <td>{p.employees}</td>
                <td><span className={`badge ${p.status === 'active' ? 'badge-success' : 'badge-neutral'}`}>{p.status}</span></td>
                <td>{p.companies}</td>
                <td>
                  <div className={style.actions}>
                    <Link to={`/super-admin/plans/${p.id}/edit`} className={style.actionBtn} title="Edit">
                      <Edit />
                    </Link>
                    <button className={style.actionBtn} title={p.status === 'active' ? 'Deactivate' : 'Activate'}>
                      {p.status === 'active' ? <ToggleRight /> : <ToggleLeft />}
                    </button>
                    <button className={classnames(style.actionBtn, style.dangerBtn)} title="Delete">
                      <Trash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
