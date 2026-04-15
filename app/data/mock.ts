// Mock data for all roles and entities

export type UserRole = 'super-admin' | 'company-admin' | 'hr' | 'accountant' | 'employee';

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  companyId?: string;
  companyName?: string;
  avatar?: string;
}

export const MOCK_USER: MockUser = {
  id: 'user-1',
  name: 'Alex Thompson',
  email: 'alex@omnipayroll.com',
  role: 'super-admin',
  avatar: 'AT',
};

export const ROLE_DASHBOARDS: Record<UserRole, string> = {
  'super-admin': '/super-admin/dashboard',
  'company-admin': '/company-admin/dashboard',
  'hr': '/hr/dashboard',
  'accountant': '/accountant/dashboard',
  'employee': '/employee/dashboard',
};

export const ROLE_LABELS: Record<UserRole, string> = {
  'super-admin': 'Super Admin',
  'company-admin': 'Company Admin',
  'hr': 'HR Manager',
  'accountant': 'Accountant',
  'employee': 'Employee',
};

export const NAV_ITEMS: Record<UserRole, { label: string; href: string; icon: string }[]> = {
  'super-admin': [
    { label: 'Dashboard', href: '/super-admin/dashboard', icon: 'layout-dashboard' },
    { label: 'Companies', href: '/super-admin/companies', icon: 'building-2' },
    { label: 'Plans', href: '/super-admin/plans', icon: 'credit-card' },
    { label: 'Subscriptions', href: '/super-admin/subscriptions', icon: 'repeat' },
    { label: 'Payments', href: '/super-admin/payments', icon: 'dollar-sign' },
    { label: 'Invoices', href: '/super-admin/invoices', icon: 'file-text' },
    { label: 'Reports', href: '/super-admin/reports', icon: 'bar-chart-2' },
    { label: 'Audit Logs', href: '/super-admin/audit-logs', icon: 'activity' },
    { label: 'Settings', href: '/super-admin/settings', icon: 'settings' },
  ],
  'company-admin': [
    { label: 'Dashboard', href: '/company-admin/dashboard', icon: 'layout-dashboard' },
    { label: 'HR Users', href: '/company-admin/hr', icon: 'users' },
    { label: 'Accountants', href: '/company-admin/accountants', icon: 'calculator' },
    { label: 'Employees', href: '/company-admin/employees', icon: 'user-check' },
    { label: 'Departments', href: '/company-admin/departments', icon: 'layers' },
    { label: 'Branches', href: '/company-admin/branches', icon: 'map-pin' },
    { label: 'Teams', href: '/company-admin/teams', icon: 'users-2' },
    { label: 'Attendance', href: '/company-admin/attendance', icon: 'calendar-check' },
    { label: 'Leaves', href: '/company-admin/leaves', icon: 'calendar-off' },
    { label: 'Payroll', href: '/company-admin/payroll', icon: 'banknote' },
    { label: 'Payslips', href: '/company-admin/payslips', icon: 'receipt' },
    { label: 'Billing', href: '/company-admin/billing', icon: 'credit-card' },
    { label: 'Documents', href: '/company-admin/documents', icon: 'folder' },
    { label: 'Settings', href: '/company-admin/settings', icon: 'settings' },
  ],
  'hr': [
    { label: 'Dashboard', href: '/hr/dashboard', icon: 'layout-dashboard' },
    { label: 'Employees', href: '/hr/employees', icon: 'users' },
    { label: 'Attendance', href: '/hr/attendance', icon: 'calendar-check' },
    { label: 'Leaves', href: '/hr/leaves', icon: 'calendar-off' },
  ],
  'accountant': [
    { label: 'Dashboard', href: '/accountant/dashboard', icon: 'layout-dashboard' },
    { label: 'Payroll', href: '/accountant/payroll', icon: 'banknote' },
    { label: 'Payslips', href: '/accountant/payslips', icon: 'receipt' },
    { label: 'Invoices', href: '/accountant/invoices', icon: 'file-text' },
    { label: 'Payments', href: '/accountant/payments', icon: 'dollar-sign' },
    { label: 'Reports', href: '/accountant/reports', icon: 'bar-chart-2' },
  ],
  'employee': [
    { label: 'Dashboard', href: '/employee/dashboard', icon: 'layout-dashboard' },
    { label: 'Profile', href: '/employee/profile', icon: 'user' },
    { label: 'Attendance', href: '/employee/attendance', icon: 'calendar-check' },
    { label: 'Leaves', href: '/employee/leaves', icon: 'calendar-off' },
    { label: 'Payslips', href: '/employee/payslips', icon: 'receipt' },
  ],
};
