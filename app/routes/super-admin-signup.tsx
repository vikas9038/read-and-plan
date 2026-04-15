import { SuperAdminRegistrationForm } from '../blocks/super-admin-signup/super-admin-registration-form';
import styles from './super-admin-signup.module.css';

export default function SuperAdminSignup() {
  return (
    <div className={styles.root}>
      <SuperAdminRegistrationForm />
    </div>
  );
}
