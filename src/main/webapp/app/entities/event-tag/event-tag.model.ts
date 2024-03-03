import { ICalendar } from 'app/entities/calendar/calendar.model';

export interface IEventTag {
  id: number;
  name?: string | null;
  colour?: string | null;
  calendar?: Pick<ICalendar, 'id'> | null;
}

export type NewEventTag = Omit<IEventTag, 'id'> & { id: null };
