import { PasswordRecoveryForm } from '../blocks/forgot-password/password-recovery-form';
import styles from './forgot-password.module.css';

export default function ForgotPassword() {
  return (
    <div className={styles.root}>
      <PasswordRecoveryForm />
    </div>
  );
}
