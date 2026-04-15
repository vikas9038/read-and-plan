import classnames from 'classnames';
import style from './attendance-calendar.module.css';

export interface AttendanceCalendarProps { className?: string; }

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
type DayStatus = 'present' | 'absent' | 'leave' | 'holiday' | 'weekend' | 'empty';

const CALENDAR: (number | null)[] = [
  null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31
];

const STATUS: Record<number, DayStatus> = {
  1: 'present', 2: 'present', 3: 'present', 4: 'present', 5: 'present',
  6: 'weekend', 7: 'weekend', 8: 'present', 9: 'present', 10: 'leave',
  11: 'present', 12: 'present', 13: 'weekend', 14: 'weekend',
  15: 'present', 16: 'present', 17: 'present', 18: 'present', 19: 'present',
  20: 'weekend', 21: 'weekend', 22: 'present', 23: 'present', 24: 'holiday',
  25: 'holiday', 26: 'present', 27: 'weekend', 28: 'weekend',
  29: 'absent', 30: 'present', 31: 'present',
};

export function AttendanceCalendar({ className }: AttendanceCalendarProps) {
  return (
    <div className={classnames(style.root, className)}>
      <h3 className={style.title}>December 2025 Calendar</h3>
      <div className={style.calendar}>
        {DAYS.map((d) => <div key={d} className={style.dayHeader}>{d}</div>)}
        {CALENDAR.map((day, i) => (
          day === null
            ? <div key={i} className={classnames(style.day, style.empty)} />
            : <div key={i} className={classnames(style.day, style[STATUS[day] || 'empty'])}>{day}</div>
        ))}
      </div>
      <div className={style.legend}>
        <div className={style.legendItem}><div className={style.legendDot} style={{ background: 'var(--color-success)' }} /> Present</div>
        <div className={style.legendItem}><div className={style.legendDot} style={{ background: 'var(--color-error)' }} /> Absent</div>
        <div className={style.legendItem}><div className={style.legendDot} style={{ background: 'var(--color-info)' }} /> Leave</div>
        <div className={style.legendItem}><div className={style.legendDot} style={{ background: 'var(--color-warning)' }} /> Holiday</div>
        <div className={style.legendItem}><div className={style.legendDot} style={{ background: 'var(--color-bg-overlay)' }} /> Weekend</div>
      </div>
    </div>
  );
}
