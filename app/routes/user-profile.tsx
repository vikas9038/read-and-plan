import { ProfileInformation } from '../blocks/user-profile/profile-information';
import { PasswordManagement } from '../blocks/user-profile/password-management';
import styles from './user-profile.module.css';

export default function UserProfile() {
  return (
    <div className={styles.root}>
      <div className={styles.header}><h1>My Profile</h1><p>Manage your account settings</p></div>
      <ProfileInformation />
      <PasswordManagement />
    </div>
  );
}
