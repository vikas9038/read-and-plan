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
    </div>
  );
}
