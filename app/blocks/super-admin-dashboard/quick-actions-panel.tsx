import { Link } from 'react-router';
import { Building2, CreditCard, FileText, Users, BarChart2, Settings } from 'lucide-react';
import classnames from 'classnames';
import style from './quick-actions-panel.module.css';

export interface QuickActionsPanelProps {
  className?: string;
}

const ACTIONS = [
  { label: 'Create Company', desc: 'Add new tenant', icon: Building2, color: '#4f6ef7', bg: 'rgba(79,110,247,0.15)', href: '/super-admin/companies/create' },
  { label: 'Manage Plans', desc: 'View all plans', icon: CreditCard, color: '#10b981', bg: 'rgba(16,185,129,0.15)', href: '/super-admin/plans' },
  { label: 'View Invoices', desc: 'All invoices', icon: FileText, color: '#f59e0b', bg: 'rgba(245,158,11,0.15)', href: '/super-admin/invoices' },
  { label: 'Manage Admins', desc: 'Company admins', icon: Users, color: '#7c3aed', bg: 'rgba(124,58,237,0.15)', href: '/super-admin/companies' },
  { label: 'Reports', desc: 'Analytics & reports', icon: BarChart2, color: '#3b82f6', bg: 'rgba(59,130,246,0.15)', href: '/super-admin/reports' },
  { label: 'Settings', desc: 'Platform config', icon: Settings, color: '#ef4444', bg: 'rgba(239,68,68,0.15)', href: '/super-admin/settings' },
];

export function QuickActionsPanel({ className }: QuickActionsPanelProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Quick Actions</h3>
      <div className={style.grid}>
        {ACTIONS.map((a) => (
          <Link key={a.href} to={a.href} className={style.action}>
            <div className={style.actionIcon} style={{ background: a.bg }}>
              <a.icon style={{ color: a.color }} />
            </div>
            <span className={style.actionLabel}>{a.label}</span>
            <span className={style.actionDesc}>{a.desc}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
