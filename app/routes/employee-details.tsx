import { useParams } from 'react-router';
import { EmployeeProfileSection } from '../blocks/employee-details/employee-profile-section';
import { EmploymentInformation } from '../blocks/employee-details/employment-information';
import { SalaryInformation } from '../blocks/employee-details/salary-information';
import { BankInformation } from '../blocks/employee-details/bank-information';
import { DocumentsSection } from '../blocks/employee-details/documents-section';
import { EmployeeActivity } from '../blocks/employee-details/employee-activity';
import styles from './employee-details.module.css';

export default function EmployeeDetails() {
  const { employeeId } = useParams();
  return (
    <div className={styles.root}>
      <EmployeeProfileSection employeeId={employeeId} />
      <div className={styles.layout}>
        <div className={styles.main}>
          <EmploymentInformation />
          <SalaryInformation />
          <BankInformation />
          <DocumentsSection />
        </div>
        <div className={styles.side}>
          <EmployeeActivity />
        </div>
      </div>
    </div>
  );
}
