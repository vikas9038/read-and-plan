import { Search } from 'lucide-react';
import classnames from 'classnames';
import style from './subscriptions-header.module.css';

export interface SubscriptionsHeaderProps {
  className?: string;
}

export function SubscriptionsHeader({ className }: SubscriptionsHeaderProps) {
  return (
    <div className={classnames(className)}>
      <div className={style.root}>
        <div className={style.left}>
          <h1>Subscriptions Management</h1>
          <p>Manage all company subscriptions</p>
        </div>
      </div>
      <div className={style.filters}>
        <div className={style.searchWrapper}>
          <Search />
          <input className={style.searchInput} placeholder="Search subscriptions..." />
        </div>
        <select className="filter-select">
          <option>All Status</option>
          <option>Active</option>
          <option>Trial</option>
          <option>Expired</option>
          <option>Cancelled</option>
        </select>
        <select className="filter-select">
          <option>All Plans</option>
          <option>Starter</option>
          <option>Professional</option>
          <option>Enterprise</option>
        </select>
      </div>
    </div>
  );
}
