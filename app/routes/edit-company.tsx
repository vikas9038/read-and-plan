import { useParams } from 'react-router';
import { Save, X } from 'lucide-react';
import { Link } from 'react-router';
import { EditCompanyForm } from '../blocks/edit-company/edit-company-form';
import { EditCompanyAdminForm } from '../blocks/edit-company/edit-company-admin-form';
import { useEditCompany } from '../hooks/use-edit-company';
import styles from './edit-company.module.css';

export default function EditCompany() {
  const { companyId } = useParams();
  const {
    form, setField, errors, saved, loading,
    adminPassword, setAdminPassword,
    adminConfirm, setAdminConfirm,
    handleSave,
  } = useEditCompany(companyId);

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <h1>Edit Company</h1>
        <p>Update company information and admin details</p>
      </div>

      <EditCompanyForm form={form} errors={errors} setField={setField} />
      <EditCompanyAdminForm
        form={form}
        errors={errors}
        setField={setField}
        adminPassword={adminPassword}
        setAdminPassword={setAdminPassword}
        adminConfirm={adminConfirm}
        setAdminConfirm={setAdminConfirm}
      />

      <div className={styles.actions}>
        <Link to={`/super-admin/companies/${companyId}`} className="btn btn-secondary">
          <X size={16} /> Cancel
        </Link>
        <button type="button" className="btn btn-primary" onClick={handleSave} disabled={loading}>
          <Save size={16} /> {loading ? 'Saving...' : 'Save Changes'}
        </button>
        {saved && <span className={styles.savedMsg}>✓ Saved successfully!</span>}
      </div>
    </div>
  );
}
