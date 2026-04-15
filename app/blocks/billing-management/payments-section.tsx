import classnames from 'classnames';
import style from './payments-section.module.css';

export interface PaymentsSectionProps { className?: string; }

const PAYMENTS = [
  { date: '2025-12-31', amount: '₹35,399', status: 'paid', method: 'Razorpay', txn: 'pay_1234abc' },
  { date: '2025-11-30', amount: '₹35,399', status: 'paid', method: 'Razorpay', txn: 'pay_5678def' },
];

export function PaymentsSection({ className }: PaymentsSectionProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Date</th><th>Amount</th><th>Status</th><th>Method</th><th>Transaction ID</th></tr></thead>
          <tbody>
            {PAYMENTS.map((p, i) => (
              <tr key={i}>
                <td>{p.date}</td><td>{p.amount}</td>
                <td><span className="badge badge-success">{p.status}</span></td>
                <td>{p.method}</td><td>{p.txn}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
