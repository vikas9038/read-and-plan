import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { LayoutDashboard, Bell, User, LogOut, Settings, ChevronDown, Menu, X, Zap, Key } from 'lucide-react';
import classnames from 'classnames';
import style from './navigation-header.module.css';
import { useCurrentUser, useRole } from '../../hooks/use-role';
import { useAuth } from '../../hooks/use-auth';
import { NAV_ITEMS, ROLE_LABELS } from '../../data/mock';

export interface NavigationHeaderProps {
  className?: string;
}

export function NavigationHeader({ className }: NavigationHeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const user = useCurrentUser();
  const role = useRole();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const navItems = NAV_ITEMS[role];

  const handleLogout = async () => {
    setDropdownOpen(false);
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <>
      <nav className={classnames(style.root, className)}>
        <Link to="/" className={style.logo}>
          <div className={style.logoIcon}>
            <Zap />
          </div>
          <span className={style.logoText}>
            Omni<span>Payroll</span>
          </span>
        </Link>

        <div className={style.spacer} />

        <div className={style.actions}>
          <button className={style.iconBtn} title="Notifications" aria-label="Notifications">
            <Bell />
            <span className={style.notifBadge}>3</span>
          </button>

          <div className={style.userMenuWrapper}>
            <button
              className={style.userMenu}
              onClick={() => setDropdownOpen((o) => !o)}
              aria-expanded={dropdownOpen}
            >
              <div className={style.avatar}>{user.avatar}</div>
              <div className={style.userInfo}>
                <span className={style.userName}>{user.name}</span>
                <span className={style.userRole}>{ROLE_LABELS[role]}</span>
              </div>
              <ChevronDown className={style.chevron} />
            </button>

            {dropdownOpen && (
              <div className={style.dropdown}>
                <Link to="/profile" className={style.dropdownItem} onClick={() => setDropdownOpen(false)}>
                  <User />
                  My Profile
                </Link>
                <Link to="/profile" className={style.dropdownItem} onClick={() => setDropdownOpen(false)}>
                  <Key />
                  Change Password
                </Link>
                <Link
                  to={role === 'super-admin' ? '/super-admin/settings' : '/company-admin/settings'}
                  className={style.dropdownItem}
                  onClick={() => setDropdownOpen(false)}
                >
                  <Settings />
                  Settings
                </Link>
                <div className={style.dropdownDivider} />
                <button
                  className={classnames(style.dropdownItem, style.dropdownDanger)}
                  onClick={handleLogout}
                >
                  <LogOut />
                  Logout
                </button>
              </div>
            )}
          </div>

          <button
            className={style.hamburger}
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile nav */}
      <div className={classnames(style.mobileNav, { [style.open]: mobileOpen })}>
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={({ isActive }) =>
              classnames(style.mobileNavItem, { [style.active]: isActive })
            }
            onClick={() => setMobileOpen(false)}
          >
            <LayoutDashboard size={18} />
            {item.label}
          </NavLink>
        ))}
      </div>
    </>
  );
}
