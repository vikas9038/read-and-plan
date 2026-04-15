import { Zap, Shield, Users, BarChart2 } from 'lucide-react';
import { LoginForm } from '../blocks/login/login-form';
import { LoginFooter } from '../blocks/login/login-footer';
import styles from './login.module.css';

export default function Login() {
  return (
    <div className={styles.root}>
      <div className={styles.left}>
        <div className={styles.brandSection}>
          <div className={styles.brandIcon}>
            <Zap />
          </div>
          <h1 className={styles.brandName}>
            Omni<span>Payroll</span>
          </h1>
          <p className={styles.brandDesc}>
            A production-ready, multi-tenant SaaS platform for comprehensive payroll and HR management.
          </p>
          <div className={styles.features}>
            <div className={styles.feature}>
              <div className={styles.featureIcon}><Shield /></div>
              <div className={styles.featureText}>
                <h4>Role-Based Access</h4>
                <p>Hierarchical permissions for Super Admin, Company Admin, HR, Accountant & Employee</p>
              </div>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}><Users /></div>
              <div className={styles.featureText}>
                <h4>Multi-Tenant Architecture</h4>
                <p>Complete isolation of company data with centralized platform control</p>
              </div>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}><BarChart2 /></div>
              <div className={styles.featureText}>
                <h4>Advanced Analytics</h4>
                <p>Comprehensive reporting across payroll, attendance, leaves and finance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.formCard}>
          <LoginForm />
          <LoginFooter />
        </div>
      </div>
    </div>
  );
}
