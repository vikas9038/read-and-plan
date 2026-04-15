import { FileText, Download, Upload } from 'lucide-react';
import classnames from 'classnames';
import style from './documents.module.css';

export interface DocumentsProps { className?: string; }

const DOCS = [
  { name: 'Aadhar Card', category: 'Identity', date: '2022-03-15' },
  { name: 'PAN Card', category: 'Identity', date: '2022-03-15' },
  { name: 'Degree Certificate', category: 'Qualification', date: '2022-03-15' },
];

export function Documents({ className }: DocumentsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h3 className={style.title}>My Documents</h3>
        <button className="btn btn-secondary btn-sm"><Upload size={14} /> Upload</button>
      </div>
      <div className={style.list}>
        {DOCS.map((d) => (
          <div key={d.name} className={style.doc}>
            <div className={style.docIcon}><FileText /></div>
            <div className={style.docInfo}>
              <div className={style.docName}>{d.name}</div>
              <div className={style.docMeta}>{d.category} · {d.date}</div>
            </div>
            <button className={style.actionBtn}><Download /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
