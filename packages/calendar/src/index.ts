import PlCalendar from './calendar.vue';
import './calendar.scss';
import 'virtual:uno.css';

export { PlCalendar };
export type CalendarInstance = InstanceType<typeof PlCalendar>;
export * from './props';
export * from './date';
export * from './constants';
