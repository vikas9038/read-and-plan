import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import classnames from 'classnames';
import style from './authentication-redirect-handler.module.css';
import { ROLE_DASHBOARDS } from '../../data/mock';
import { useRole } from '../../hooks/use-role';

export interface AuthenticationRedirectHandlerProps {
  className?: string;
}

export function AuthenticationRedirectHandler({ className }: AuthenticationRedirectHandlerProps) {
  const navigate = useNavigate();
  const role = useRole();

  useEffect(() => {
    const isLoggedIn = true; // Mock: always logged in
    if (isLoggedIn) {
      navigate(ROLE_DASHBOARDS[role], { replace: true });
    } else {
      navigate('/login', { replace: true });
    }
  }, [navigate, role]);

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.spinner} />
    </div>
  );
}
