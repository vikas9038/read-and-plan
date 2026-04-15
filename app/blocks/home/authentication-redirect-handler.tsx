import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import classnames from 'classnames';
import style from './authentication-redirect-handler.module.css';
import { ROLE_DASHBOARDS } from '../../data/mock';
import { useAuth } from '../../hooks/use-auth';
import { hasSuperAdminAccount } from '../../data/users';

export interface AuthenticationRedirectHandlerProps {
  className?: string;
}

export function AuthenticationRedirectHandler({ className }: AuthenticationRedirectHandlerProps) {
  const navigate = useNavigate();
  const { isLoggedIn, user, loading } = useAuth();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (loading) return;

    async function redirect() {
      if (isLoggedIn && user) {
        navigate(ROLE_DASHBOARDS[user.role], { replace: true });
        return;
      }
      const hasAdmin = await hasSuperAdminAccount();
      if (hasAdmin) {
        navigate('/login', { replace: true });
      } else {
        navigate('/setup/super-admin-signup', { replace: true });
      }
      setChecked(true);
    }

    redirect();
  }, [loading, isLoggedIn, user, navigate]);

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.spinner} />
    </div>
  );
}
