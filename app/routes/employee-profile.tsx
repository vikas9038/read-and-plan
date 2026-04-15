import { ProfileHeader } from '../blocks/employee-profile/profile-header';
import { PersonalInformation } from '../blocks/employee-profile/personal-information';
import { EmploymentInformation } from '../blocks/employee-profile/employment-information';
import { BankInformation } from '../blocks/employee-profile/bank-information';
import { Documents } from '../blocks/employee-profile/documents';
import styles from './employee-profile.module.css';

export default function EmployeeProfile() {
  return (
    <div className={styles.root}>
      <ProfileHeader />
      <PersonalInformation />
      <EmploymentInformation />
      <BankInformation />
      <Documents />
    </div>
  );
}
