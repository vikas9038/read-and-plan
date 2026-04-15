import { NewPasswordForm } from '../blocks/reset-password/new-password-form';
import styles from './reset-password.module.css';

export default function ResetPassword() {
  return (
    <div className={styles.root}>
      <NewPasswordForm />
    </div>
  );
}
