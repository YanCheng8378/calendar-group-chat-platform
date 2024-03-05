import dayjs from 'dayjs/esm';
import { ILocation } from 'app/entities/location/location.model';
import { ICalendar } from 'app/entities/calendar/calendar.model';
import { IEventTag } from 'app/entities/event-tag/event-tag.model';

export interface IEvent {
  id: number;
  name?: string | null;
  description?: string | null;
  voting?: string | null;
  startTime?: dayjs.Dayjs | null;
  endTime?: dayjs.Dayjs | null;
  location?: Pick<ILocation, 'id'> | null;
  calendar?: Pick<ICalendar, 'id'> | null;
  eventTag?: Pick<IEventTag, 'id'> | null;
}

export type NewEvent = Omit<IEvent, 'id'> & { id: null };
