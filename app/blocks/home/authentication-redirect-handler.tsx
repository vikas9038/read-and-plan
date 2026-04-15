import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import classnames from 'classnames';
import style from './authentication-redirect-handler.module.css';
import { ROLE_DASHBOARDS } from '../../data/mock';
import { useAuth } from '../../hooks/use-auth';

export interface AuthenticationRedirectHandlerProps {
  className?: string;
}

export function AuthenticationRedirectHandler({ className }: AuthenticationRedirectHandlerProps) {
  const navigate = useNavigate();
  const { isLoggedIn, user } = useAuth();

  useEffect(() => {
    if (isLoggedIn && user) {
      navigate(ROLE_DASHBOARDS[user.role], { replace: true });
    } else {
      navigate('/setup/super-admin-signup', { replace: true });
    }
  }, [navigate, isLoggedIn, user]);

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.spinner} />
    </div>
  );
}
