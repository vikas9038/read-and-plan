import { FileText, Download, Trash2, Upload } from 'lucide-react';
import classnames from 'classnames';
import style from './documents-section.module.css';

export interface DocumentsSectionProps { className?: string; }

const DOCS = [
  { name: 'Aadhar Card', category: 'Identity', date: '2022-03-15' },
  { name: 'PAN Card', category: 'Identity', date: '2022-03-15' },
  { name: 'Degree Certificate', category: 'Qualification', date: '2022-03-15' },
  { name: 'Offer Letter', category: 'Employment', date: '2022-03-15' },
];

export function DocumentsSection({ className }: DocumentsSectionProps) {
  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <h3 className={style.title}>Documents</h3>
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
            <div className={style.docActions}>
              <button className={style.actionBtn}><Download /></button>
              <button className={style.actionBtn}><Trash2 /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
