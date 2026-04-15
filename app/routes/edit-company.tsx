import { useParams, Link } from 'react-router';
import { EditCompanyForm } from '../blocks/edit-company/edit-company-form';
import { EditCompanyAdminForm } from '../blocks/edit-company/edit-company-admin-form';
import { FormActions } from '../blocks/create-company/form-actions';
import styles from './edit-company.module.css';

export default function EditCompany() {
  const { companyId } = useParams();
  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <h1>Edit Company</h1>
        <p>Update company information and admin details</p>
      </div>
      <EditCompanyForm companyId={companyId} />
      <EditCompanyAdminForm companyId={companyId} />
      <FormActions cancelHref={`/super-admin/companies/${companyId}`} submitLabel="Save Changes" />
    </div>
  );
}
