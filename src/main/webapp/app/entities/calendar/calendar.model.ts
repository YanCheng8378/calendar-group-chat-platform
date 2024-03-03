import { CalendarType } from 'app/entities/enumerations/calendar-type.model';

export interface ICalendar {
  id: number;
  calendarType?: CalendarType | null;
}

export type NewCalendar = Omit<ICalendar, 'id'> & { id: null };
