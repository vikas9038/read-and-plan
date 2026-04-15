import { InvoicesHeader } from '../blocks/invoices-management/invoices-header';
import { InvoiceSummaryCards } from '../blocks/invoices-management/invoice-summary-cards';
import { InvoicesTable } from '../blocks/invoices-management/invoices-table';
import styles from './invoices-management.module.css';

export default function InvoicesManagement() {
  return (
    <div className={styles.root}>
      <InvoicesHeader />
      <InvoiceSummaryCards />
      <InvoicesTable />
    </div>
  );
}
