import { Link, useLocation } from 'react-router';
import { ChevronRight, Home } from 'lucide-react';
import classnames from 'classnames';
import style from './breadcrumb-navigation.module.css';

export interface BreadcrumbNavigationProps {
  className?: string;
}

const ROUTE_LABELS: Record<string, string> = {
  'super-admin': 'Super Admin',
  'company-admin': 'Company Admin',
  'hr': 'HR',
  'accountant': 'Accountant',
  'employee': 'Employee',
  'dashboard': 'Dashboard',
  'companies': 'Companies',
  'create': 'Create',
  'edit': 'Edit',
  'plans': 'Plans',
  'subscriptions': 'Subscriptions',
  'payments': 'Payments',
  'invoices': 'Invoices',
  'reports': 'Reports',
  'audit-logs': 'Audit Logs',
  'settings': 'Settings',
  'factory-reset': 'Factory Reset',
  'setup': 'Setup',
  'login': 'Login',
  'forgot-password': 'Forgot Password',
  'reset-password': 'Reset Password',
  'profile': 'Profile',
  'employees': 'Employees',
  'departments': 'Departments',
  'branches': 'Branches',
  'teams': 'Teams',
  'attendance': 'Attendance',
  'leaves': 'Leaves',
  'payroll': 'Payroll',
  'payslips': 'Payslips',
  'billing': 'Billing',
  'documents': 'Documents',
  'super-admin-signup': 'Super Admin Signup',
  'change-password': 'Change Password',
  'accountants': 'Accountants',
};

export function BreadcrumbNavigation({ className }: BreadcrumbNavigationProps) {
  const location = useLocation();
  const pathSegments = location.pathname.split('/').filter(Boolean);

  if (pathSegments.length === 0) return null;

  const crumbs = pathSegments.map((segment, index) => {
    const href = '/' + pathSegments.slice(0, index + 1).join('/');
    const label = ROUTE_LABELS[segment] ?? segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
    const isLast = index === pathSegments.length - 1;
    return { href, label, isLast };
  });

  return (
    <nav className={classnames(style.root, className)} aria-label="Breadcrumb">
      <Link to="/" className={style.item}>
        <Home className={style.homeIcon} />
      </Link>
      {crumbs.map((crumb) => (
        <span key={crumb.href} style={{ display: 'contents' }}>
          <ChevronRight className={style.separator} size={12} />
          {crumb.isLast ? (
            <span className={style.current}>{crumb.label}</span>
          ) : (
            <Link to={crumb.href} className={style.item}>
              {crumb.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
