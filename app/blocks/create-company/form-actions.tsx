import { Link } from 'react-router';
import { Save, X } from 'lucide-react';
import classnames from 'classnames';
import style from './form-actions.module.css';

export interface FormActionsProps {
  className?: string;
  cancelHref?: string;
  submitLabel?: string;
  onSubmit?: () => void;
  loading?: boolean;
}

export function FormActions({ className, cancelHref = '/super-admin/companies', submitLabel = 'Create Company', loading }: FormActionsProps) {
  return (
    <div className={classnames(style.root, className)}>
      <Link to={cancelHref} className="btn btn-secondary">
        <X size={16} /> Cancel
      </Link>
      <button type="submit" className="btn btn-primary" disabled={loading}>
        <Save size={16} /> {loading ? 'Saving...' : submitLabel}
      </button>
    </div>
  );
}
