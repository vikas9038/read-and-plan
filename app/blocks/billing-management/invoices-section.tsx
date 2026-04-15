import classnames from 'classnames';
import style from './invoices-section.module.css';
import { useAuth } from '../../hooks/use-auth';

export interface InvoicesSectionProps { className?: string; }

export function InvoicesSection({ className }: InvoicesSectionProps) {
  const { user } = useAuth();
  const invKey = user?.companyId ? `omnipayroll_billing_invoices_${user.companyId}` : null;
  let invoices: { num: string; amount: string; tax: string; total: string; date: string; due: string; status: string }[] = [];
  if (invKey) {
    try { invoices = JSON.parse(localStorage.getItem(invKey) ?? '[]'); } catch { /* ignore */ }
  }

  return (
    <div className={classnames(style.root, className)}>
      {invoices.length === 0 ? (
        <div className={style.empty}>No invoices yet.</div>
      ) : (
        <div className={style.tableWrapper}>
          <table className={style.table}>
            <thead><tr><th>Invoice #</th><th>Amount</th><th>Tax</th><th>Total</th><th>Date</th><th>Due Date</th><th>Status</th></tr></thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.num}>
                  <td>{inv.num}</td><td>{inv.amount}</td><td>{inv.tax}</td><td>{inv.total}</td>
                  <td>{inv.date}</td><td>{inv.due}</td>
                  <td><span className="badge badge-success">{inv.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
