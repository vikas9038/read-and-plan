import { Link } from 'react-router';
import { Zap } from 'lucide-react';
import classnames from 'classnames';
import style from './footer-information.module.css';

export interface FooterInformationProps {
  className?: string;
}

export function FooterInformation({ className }: FooterInformationProps) {
  const year = new Date().getFullYear();

  return (
    <footer className={classnames(style.root, className)}>
      <div className={style.inner}>
        <div className={style.brand}>
          <div className={style.brandLogo}>
            <div className={style.brandIcon}>
              <Zap />
            </div>
            <span className={style.brandName}>
              Omni<span>Payroll</span>
            </span>
          </div>
          <p className={style.brandDesc}>
            A production-ready, multi-tenant SaaS platform for comprehensive payroll and human resource management.
          </p>
        </div>

        <div className={style.col}>
          <h4>Product</h4>
          <div className={style.links}>
            <Link to="/super-admin/dashboard" className={style.link}>Dashboard</Link>
            <Link to="/super-admin/companies" className={style.link}>Companies</Link>
            <Link to="/super-admin/plans" className={style.link}>Plans</Link>
            <Link to="/super-admin/reports" className={style.link}>Reports</Link>
          </div>
        </div>

        <div className={style.col}>
          <h4>Support</h4>
          <div className={style.links}>
            <Link to="#" className={style.link}>Documentation</Link>
            <Link to="#" className={style.link}>Help Center</Link>
            <Link to="#" className={style.link}>Contact Us</Link>
            <Link to="#" className={style.link}>Status Page</Link>
          </div>
        </div>

        <div className={style.col}>
          <h4>Legal</h4>
          <div className={style.links}>
            <Link to="#" className={style.link}>Privacy Policy</Link>
            <Link to="#" className={style.link}>Terms of Service</Link>
            <Link to="#" className={style.link}>Cookie Policy</Link>
            <Link to="#" className={style.link}>GDPR</Link>
          </div>
        </div>
      </div>

      <div className={style.bottom}>
        <p className={style.copyright}>
          &copy; {year} OmniPayroll. All rights reserved.
        </p>
        <div className={style.bottomLinks}>
          <Link to="#" className={style.link}>Privacy</Link>
          <Link to="#" className={style.link}>Terms</Link>
          <Link to="#" className={style.link}>Support</Link>
        </div>
      </div>
    </footer>
  );
}
