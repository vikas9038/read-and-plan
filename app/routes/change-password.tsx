import { ChangePasswordForm } from '../blocks/change-password/change-password-form';
import styles from './change-password.module.css';

export default function ChangePassword() {
  return (
    <div className={styles.root}>
      <div className={styles.header}><h1>Change Password</h1><p>Update your account password</p></div>
      <ChangePasswordForm />
    </div>
  );
}
