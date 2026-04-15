import { ResetWarningSection } from '../blocks/factory-reset/reset-warning-section';
import { ResetConfirmationModal } from '../blocks/factory-reset/reset-confirmation-modal';
import styles from './factory-reset.module.css';

export default function FactoryReset() {
  return (
    <div className={styles.root}>
      <div className={styles.header}><h1>Factory Reset</h1><p>Reset the entire system to its initial state</p></div>
      <ResetWarningSection />
      <ResetConfirmationModal />
    </div>
  );
}
