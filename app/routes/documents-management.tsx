import { DocumentsHeader } from '../blocks/documents-management/documents-header';
import { DocumentsTable } from '../blocks/documents-management/documents-table';
import styles from './documents-management.module.css';

export default function DocumentsManagement() {
  return (
    <div className={styles.root}>
      <DocumentsHeader />
      <DocumentsTable />
    </div>
  );
}
