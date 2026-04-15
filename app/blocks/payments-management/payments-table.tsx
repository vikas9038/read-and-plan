import { Eye, RefreshCw, CornerUpLeft } from 'lucide-react';
import classnames from 'classnames';
import style from './payments-table.module.css';

export interface PaymentsTableProps { className?: string; }

const PAYMENTS = [
  { id: 'PAY001', company: 'TechCorp Pvt Ltd', amount: '₹29,999', date: '2025-12-31', status: 'paid', method: 'Razorpay', txn: 'pay_123abc' },
  { id: 'PAY002', company: 'GlobalSoft Inc', amount: '₹8,999', date: '2025-12-15', status: 'paid', method: 'Razorpay', txn: 'pay_456def' },
  { id: 'PAY003', company: 'Infra Solutions', amount: '₹2,999', date: '2025-12-01', status: 'pending', method: 'Razorpay', txn: '-' },
  { id: 'PAY004', company: 'DataTech Systems', amount: '₹8,999', date: '2025-11-30', status: 'failed', method: 'Razorpay', txn: '-' },
  { id: 'PAY005', company: 'Nexus Corp', amount: '₹2,999', date: '2025-11-01', status: 'overdue', method: 'Razorpay', txn: '-' },
];

const STATUS_CLASS: Record<string, string> = { paid: 'badge-success', pending: 'badge-warning', failed: 'badge-error', overdue: 'badge-error' };

export function PaymentsTable({ className }: PaymentsTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr><th>Payment ID</th><th>Company</th><th>Amount</th><th>Date</th><th>Status</th><th>Method</th><th>Transaction ID</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {PAYMENTS.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td><td>{p.company}</td><td>{p.amount}</td><td>{p.date}</td>
                <td><span className={`badge ${STATUS_CLASS[p.status]}`}>{p.status}</span></td>
                <td>{p.method}</td><td>{p.txn}</td>
                <td style={{ display: 'flex', gap: '4px' }}>
                  <button className={style.actionBtn}><Eye /></button>
                  <button className={style.actionBtn}><RefreshCw /></button>
                  <button className={style.actionBtn}><CornerUpLeft /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
