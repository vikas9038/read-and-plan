import { Eye, Download } from 'lucide-react';
import classnames from 'classnames';
import style from './invoices-section.module.css';

export interface InvoicesSectionProps { className?: string; }

const INVOICES = [
  { num: 'INV-2025-012', amount: '₹29,999', tax: '₹5,400', total: '₹35,399', date: '2025-12-01', due: '2025-12-31', status: 'paid' },
  { num: 'INV-2025-011', amount: '₹29,999', tax: '₹5,400', total: '₹35,399', date: '2025-11-01', due: '2025-11-30', status: 'paid' },
];

export function InvoicesSection({ className }: InvoicesSectionProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Invoice #</th><th>Amount</th><th>Tax</th><th>Total</th><th>Date</th><th>Due Date</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {INVOICES.map((inv) => (
              <tr key={inv.num}>
                <td>{inv.num}</td><td>{inv.amount}</td><td>{inv.tax}</td><td>{inv.total}</td>
                <td>{inv.date}</td><td>{inv.due}</td>
                <td><span className="badge badge-success">{inv.status}</span></td>
                <td style={{ display: 'flex', gap: 4 }}>
                  <button className={style.actionBtn}><Eye /></button>
                  <button className={style.actionBtn}><Download /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
