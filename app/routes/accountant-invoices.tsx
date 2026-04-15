import { InvoicesHeader } from '../blocks/accountant-invoices/invoices-header';
import { InvoicesTable } from '../blocks/accountant-invoices/invoices-table';
import styles from './accountant-invoices.module.css';

export default function AccountantInvoices() {
  return (
    <div className={styles.root}>
      <InvoicesHeader />
      <InvoicesTable />
    </div>
  );
}
