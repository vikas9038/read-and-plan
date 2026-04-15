import { Link } from 'react-router';
import { RotateCcw } from 'lucide-react';
import { GeneralSettings } from '../blocks/platform-settings/general-settings';
import { BillingSettings } from '../blocks/platform-settings/billing-settings';
import { RazorpayConfiguration } from '../blocks/platform-settings/razorpay-configuration';
import { NotificationTemplates } from '../blocks/platform-settings/notification-templates';
import styles from './platform-settings.module.css';

export default function PlatformSettings() {
  return (
    <div className={styles.root}>
      <div className={styles.header}><h1>Platform Settings</h1><p>Configure global platform settings and integrations</p></div>
      <GeneralSettings />
      <BillingSettings />
      <RazorpayConfiguration />
      <NotificationTemplates />
      <div className={styles.dangerZone}>
        <div className={styles.dangerHeader}>
          <h3 className={styles.dangerTitle}>Danger Zone</h3>
        </div>
        <div className={styles.dangerBody}>
          <div className={styles.dangerInfo}>
            <p className={styles.dangerLabel}>Factory Reset</p>
            <p className={styles.dangerDesc}>Permanently delete all data, users, and settings. This action cannot be undone.</p>
          </div>
          <Link to="/super-admin/settings/factory-reset" className={styles.resetBtn}>
            <RotateCcw size={16} />
            Factory Reset
          </Link>
        </div>
      </div>
    </div>
  );
}
