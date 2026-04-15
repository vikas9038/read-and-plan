import { Download, Trash2 } from 'lucide-react';
import classnames from 'classnames';
import style from './documents-table.module.css';

export interface DocumentsTableProps { className?: string; }

const DOCS = [
  { name: 'Company Registration Certificate', category: 'Legal', uploadedBy: 'John Smith', date: '2024-01-15' },
  { name: 'GST Certificate', category: 'Tax', uploadedBy: 'John Smith', date: '2024-01-15' },
  { name: 'PAN Card', category: 'Identity', uploadedBy: 'John Smith', date: '2024-01-15' },
  { name: 'MOA', category: 'Legal', uploadedBy: 'John Smith', date: '2024-01-15' },
];

export function DocumentsTable({ className }: DocumentsTableProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.tableWrapper}>
        <table className={style.table}>
          <thead><tr><th>Document Name</th><th>Category</th><th>Uploaded By</th><th>Date</th><th>Actions</th></tr></thead>
          <tbody>
            {DOCS.map((d, i) => (
              <tr key={i}>
                <td>{d.name}</td><td>{d.category}</td><td>{d.uploadedBy}</td><td>{d.date}</td>
                <td><div className={style.actions}>
                  <button className={style.actionBtn}><Download /></button>
                  <button className={style.actionBtn}><Trash2 /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
