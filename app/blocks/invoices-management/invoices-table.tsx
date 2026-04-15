import { Eye, Download, CheckCircle, Trash2 } from 'lucide-react';
import classnames from 'classnames';
import style from './invoices-table.module.css';

export interface InvoicesTableProps { className?: string; }

const INVOICES = [
  { num: 'INV-2025-001', company: 'TechCorp Pvt Ltd', amount: '₹29,999', tax: '₹5,400', total: '₹35,399', date: '2025-12-01', due: '2025-12-31', status: 'paid' },
  { num: 'INV-2025-002', company: 'GlobalSoft Inc', amount: '₹8,999', tax: '₹1,620', total: '₹10,619', date: '2025-12-01', due: '2025-12-31', status: 'unpaid' },
  { num: 'INV-2025-003', company: 'Infra Solutions', amount: '₹2,999', tax: '₹540', total: '₹3,539', date: '2025-11-01', due: '2025-11-30', status: 'overdue' },
  { num: 'INV-2025-004', company: 'Apex Technologies', amount: '₹29,999', tax: '₹5,400', total: '₹35,399', date: '2025-12-15', due: '2026-01-15', status: 'draft' },
];

const STATUS_CLASS: Record<string, string> = { paid: 'badge-success', unpaid: 'badge-warning', overdue: 'badge-error', draft: 'badge-neutral', cancelled: 'badge-neutral' };

export function InvoicesTable({ className }: InvoicesTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead>
            <tr><th>Invoice #</th><th>Company</th><th>Amount</th><th>Tax</th><th>Total</th><th>Date</th><th>Due Date</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {INVOICES.map((inv) => (
              <tr key={inv.num}>
                <td>{inv.num}</td><td>{inv.company}</td><td>{inv.amount}</td><td>{inv.tax}</td>
                <td>{inv.total}</td><td>{inv.date}</td><td>{inv.due}</td>
                <td><span className={`badge ${STATUS_CLASS[inv.status]}`}>{inv.status}</span></td>
                <td style={{ display: 'flex', gap: '4px' }}>
                  <button className={style.actionBtn}><Eye /></button>
                  <button className={style.actionBtn}><Download /></button>
                  <button className={style.actionBtn}><CheckCircle /></button>
                  <button className={style.actionBtn}><Trash2 /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
