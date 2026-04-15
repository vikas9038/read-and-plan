import { Link } from 'react-router';
import classnames from 'classnames';
import style from './login-footer.module.css';

export interface LoginFooterProps {
  className?: string;
}

export function LoginFooter({ className }: LoginFooterProps) {
  return (
    <div className={classnames(style.root, className)}>
      <p className={style.text}>&copy; {new Date().getFullYear()} OmniPayroll. All rights reserved.</p>
      <div className={style.links}>
        <Link to="#" className={style.link}>Support</Link>
        <span className={style.dot}>·</span>
        <Link to="#" className={style.link}>Privacy Policy</Link>
        <span className={style.dot}>·</span>
        <Link to="#" className={style.link}>Terms of Service</Link>
      </div>
    </div>
  );
}
