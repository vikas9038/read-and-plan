import { useState, useEffect } from 'react';

export interface Document {
  id: string;
  name: string;
  category: string;
  uploadedBy: string;
  date: string;
  companyId: string;
  employeeId?: string;
  dataUrl?: string;
}

const STORAGE_KEY = 'omnipayroll_documents';

function load(): Document[] {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]'); } catch { return []; }
}
function save(items: Document[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function useDocuments(companyId?: string, employeeId?: string) {
  const [documents, setDocuments] = useState<Document[]>([]);

  function reload() {
    let all = load();
    if (companyId) all = all.filter((d) => d.companyId === companyId);
    if (employeeId) all = all.filter((d) => d.employeeId === employeeId);
    setDocuments(all);
  }

  useEffect(() => { reload(); }, [companyId, employeeId]); // eslint-disable-line

  function addDocument(doc: Omit<Document, 'id' | 'date'>) {
    const all = load();
    all.push({ ...doc, id: `doc_${Date.now()}`, date: new Date().toISOString().split('T')[0] });
    save(all);
    reload();
  }

  function removeDocument(id: string) {
    save(load().filter((d) => d.id !== id));
    reload();
  }

  return { documents, addDocument, removeDocument };
}
