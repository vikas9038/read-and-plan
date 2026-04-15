import classnames from 'classnames';
import style from './payments-section.module.css';
import { useAuth } from '../../hooks/use-auth';

export interface PaymentsSectionProps { className?: string; }

export function PaymentsSection({ className }: PaymentsSectionProps) {
  const { user } = useAuth();
  const pmtKey = user?.companyId ? `omnipayroll_billing_payments_${user.companyId}` : null;
  let payments: { date: string; amount: string; status: string; method: string; txn: string }[] = [];
  if (pmtKey) {
    try { payments = JSON.parse(localStorage.getItem(pmtKey) ?? '[]'); } catch { /* ignore */ }
  }

  return (
    <div className={classnames(style.root, className)}>
      {payments.length === 0 ? (
        <div className={style.empty}>No payment records yet.</div>
      ) : (
        <div className={style.tableWrapper}>
          <table className={style.table}>
            <thead><tr><th>Date</th><th>Amount</th><th>Status</th><th>Method</th><th>Transaction ID</th></tr></thead>
            <tbody>
              {payments.map((p, i) => (
                <tr key={i}>
                  <td>{p.date}</td><td>{p.amount}</td>
                  <td><span className="badge badge-success">{p.status}</span></td>
                  <td>{p.method}</td><td>{p.txn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
