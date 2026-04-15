import { Save } from 'lucide-react';
import classnames from 'classnames';
import style from './razorpay-configuration.module.css';

export interface RazorpayConfigurationProps { className?: string; }

export function RazorpayConfiguration({ className }: RazorpayConfigurationProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>Razorpay Configuration</h3>
      <div className={style.section}>
        <div className={style.sectionLabel}>Test Environment <span className={style.testBadge}>TEST</span></div>
        <div className={style.grid}>
          <div className={style.formGroup}><label className={style.label}>Test Key ID</label><input className={style.input} placeholder="rzp_test_..." /></div>
          <div className={style.formGroup}><label className={style.label}>Test Key Secret</label><input className={style.input} type="password" placeholder="••••••••" /></div>
          <div className={style.formGroup}><label className={style.label}>Webhook URL</label><input className={style.input} placeholder="https://..." /></div>
        </div>
      </div>
      <div className={style.section}>
        <div className={style.sectionLabel}>Live Environment <span className={style.liveBadge}>LIVE</span></div>
        <div className={style.grid}>
          <div className={style.formGroup}><label className={style.label}>Live Key ID</label><input className={style.input} placeholder="rzp_live_..." /></div>
          <div className={style.formGroup}><label className={style.label}>Live Key Secret</label><input className={style.input} type="password" placeholder="••••••••" /></div>
          <div className={style.formGroup}><label className={style.label}>Webhook Secret</label><input className={style.input} placeholder="Webhook secret" /></div>
        </div>
      </div>
      <div className={style.saveBtn}><button className="btn btn-primary"><Save size={16} /> Save Razorpay Settings</button></div>
    </div>
  );
}
