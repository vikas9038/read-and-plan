import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../hooks/use-auth';

interface RouteGuardProps {
  children: React.ReactNode;
}

/**
 * Redirects unauthenticated users to the login page.
 * Wrap protected page components with this guard.
 */
export function RouteGuard({ children }: RouteGuardProps) {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login', { replace: true });
    }
  }, [isLoggedIn, navigate]);

  if (!isLoggedIn) return null;

  return <>{children}</>;
}
