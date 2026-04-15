import { NavLink } from 'react-router';
import {
  LayoutDashboard, Building2, CreditCard, Repeat, DollarSign,
  FileText, BarChart2, Activity, Settings, Users, Calculator,
  UserCheck, Layers, MapPin, Users2, CalendarCheck, CalendarOff,
  Banknote, Receipt, Folder, User
} from 'lucide-react';
import classnames from 'classnames';
import style from './sidebar.module.css';
import { useRole } from '../../hooks/use-role';
import { NAV_ITEMS } from '../../data/mock';

const ICON_MAP: Record<string, React.ReactNode> = {
  'layout-dashboard': <LayoutDashboard size={18} />,
  'building-2': <Building2 size={18} />,
  'credit-card': <CreditCard size={18} />,
  'repeat': <Repeat size={18} />,
  'dollar-sign': <DollarSign size={18} />,
  'file-text': <FileText size={18} />,
  'bar-chart-2': <BarChart2 size={18} />,
  'activity': <Activity size={18} />,
  'settings': <Settings size={18} />,
  'users': <Users size={18} />,
  'calculator': <Calculator size={18} />,
  'user-check': <UserCheck size={18} />,
  'layers': <Layers size={18} />,
  'map-pin': <MapPin size={18} />,
  'users-2': <Users2 size={18} />,
  'calendar-check': <CalendarCheck size={18} />,
  'calendar-off': <CalendarOff size={18} />,
  'banknote': <Banknote size={18} />,
  'receipt': <Receipt size={18} />,
  'folder': <Folder size={18} />,
  'user': <User size={18} />,
};

export function Sidebar() {
  const role = useRole();
  const navItems = NAV_ITEMS[role];

  return (
    <aside className={style.sidebar}>
      <div className={style.section}>
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={({ isActive }) =>
              classnames(style.navItem, { [style.active]: isActive })
            }
          >
            <span className={style.navIcon}>
              {ICON_MAP[item.icon] ?? <LayoutDashboard size={18} />}
            </span>
            {item.label}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
