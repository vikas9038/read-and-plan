import { Building2, CreditCard, DollarSign, Settings, UserPlus } from 'lucide-react';
import classnames from 'classnames';
import style from './recent-activity-feed.module.css';

export interface RecentActivityFeedProps {
  className?: string;
}

const ACTIVITIES = [
  { icon: Building2, color: '#4f6ef7', bg: 'rgba(79,110,247,0.12)', text: <><strong>TechCorp Pvt Ltd</strong> was created and onboarded</>, time: '2 hours ago' },
  { icon: CreditCard, color: '#10b981', bg: 'rgba(16,185,129,0.12)', text: <><strong>GlobalSoft Inc</strong> upgraded plan to Enterprise</>, time: '4 hours ago' },
  { icon: DollarSign, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', text: <>Payment of <strong>₹29,000</strong> received from Infra Solutions</>, time: '6 hours ago' },
  { icon: UserPlus, color: '#7c3aed', bg: 'rgba(124,58,237,0.12)', text: <>New Company Admin <strong>Rajan Mehta</strong> created for DataTech</>, time: '8 hours ago' },
  { icon: Settings, color: '#ef4444', bg: 'rgba(239,68,68,0.12)', text: <>Platform settings updated by <strong>Super Admin</strong></>, time: '12 hours ago' },
  { icon: Building2, color: '#4f6ef7', bg: 'rgba(79,110,247,0.12)', text: <><strong>Apex Technologies</strong> subscription renewed</>, time: '1 day ago' },
];

export function RecentActivityFeed({ className }: RecentActivityFeedProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Recent Activity</h3>
      <div className={style.list}>
        {ACTIVITIES.map((a, i) => (
          <div key={i} className={style.item}>
            <div className={style.iconBox} style={{ background: a.bg }}>
              <a.icon style={{ color: a.color }} />
            </div>
            <div className={style.content}>
              <div className={style.text}>{a.text}</div>
              <div className={style.time}>{a.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
