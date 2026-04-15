import classnames from 'classnames';
import style from './payments-table.module.css';

export interface PaymentsTableProps { className?: string; }

const PAYMENTS = [
  { date: '2025-12-31', amount: '₹35,399', status: 'paid', method: 'Razorpay', txn: 'pay_1234abc' },
  { date: '2025-11-30', amount: '₹35,399', status: 'paid', method: 'Razorpay', txn: 'pay_5678def' },
  { date: '2025-10-31', amount: '₹35,399', status: 'paid', method: 'Razorpay', txn: 'pay_9012ghi' },
];

export function PaymentsTable({ className }: PaymentsTableProps) {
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
