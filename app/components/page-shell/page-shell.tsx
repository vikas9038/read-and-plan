import classnames from 'classnames';
import style from './page-shell.module.css';

export interface PageShellProps {
  children: React.ReactNode;
  className?: string;
}

export function PageShell({ children, className }: PageShellProps) {
  return <div className={classnames(style.root, className)}>{children}</div>;
}
