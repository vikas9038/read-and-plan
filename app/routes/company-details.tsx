import { useParams } from 'react-router';
import { CompanyInformation } from '../blocks/company-details/company-information';
import { CompanyAdminInformation } from '../blocks/company-details/company-admin-information';
import { SubscriptionAndBilling } from '../blocks/company-details/subscription-and-billing';
import { UserStatistics } from '../blocks/company-details/user-statistics';
import { CompanyActions } from '../blocks/company-details/company-actions';
import styles from './company-details.module.css';

export default function CompanyDetails() {
  const { companyId } = useParams();
  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div>
          <h1>TechCorp Pvt Ltd</h1>
          <p>Company details and management</p>
        </div>
        <span className="badge badge-success">Active</span>
      </div>
      <div className={styles.layout}>
        <div className={styles.main}>
          <CompanyInformation companyId={companyId} />
          <CompanyAdminInformation companyId={companyId} />
          <SubscriptionAndBilling companyId={companyId} />
        </div>
        <div className={styles.side}>
          <UserStatistics companyId={companyId} />
          <CompanyActions companyId={companyId} />
        </div>
      </div>
    </div>
  );
}
