import { useRef } from 'react';
import { Download, Trash2, Upload } from 'lucide-react';
import classnames from 'classnames';
import style from './documents-table.module.css';
import { useDocuments } from '../../hooks/use-documents';
import { useAuth } from '../../hooks/use-auth';

export interface DocumentsTableProps { className?: string; employeeId?: string; }

export function DocumentsTable({ className, employeeId }: DocumentsTableProps) {
  const { user } = useAuth();
  const { documents, addDocument, removeDocument } = useDocuments(user?.companyId, employeeId);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      addDocument({
        name: file.name,
        category: 'Other',
        uploadedBy: user?.name ?? 'Admin',
        companyId: user?.companyId ?? '',
        employeeId,
      });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.controls}>
        <span className={style.count}>{documents.length} document{documents.length !== 1 ? 's' : ''}</span>
        <button className="btn btn-primary btn-sm" onClick={() => fileRef.current?.click()} type="button">
          <Upload size={14} /> Upload Document
        </button>
        <input ref={fileRef} type="file" style={{ display: 'none' }} onChange={handleUpload} />
      </div>
      {documents.length === 0 ? (
        <div className={style.empty}>No documents uploaded yet.</div>
      ) : (
        <div className={style.tableWrapper}>
          <table className={style.table}>
            <thead><tr><th>Document Name</th><th>Category</th><th>Uploaded By</th><th>Date</th><th>Actions</th></tr></thead>
            <tbody>
              {documents.map((d) => (
                <tr key={d.id}>
                  <td>{d.name}</td><td>{d.category}</td><td>{d.uploadedBy}</td><td>{d.date}</td>
                  <td><div className={style.actions}>
                    <button className={style.actionBtn} title="Delete" onClick={() => removeDocument(d.id)}><Trash2 size={14} /></button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
