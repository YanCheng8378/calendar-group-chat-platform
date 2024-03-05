import dayjs from 'dayjs/esm';
import { ILocation } from 'app/entities/location/location.model';
import { IAppUser } from 'app/entities/app-user/app-user.model';
import { ICalendar } from 'app/entities/calendar/calendar.model';
import { IEventTag } from 'app/entities/event-tag/event-tag.model';
import { IUserGroup } from 'app/entities/user-group/user-group.model';
import { SourceType } from 'app/entities/enumerations/source-type.model';

export interface IEvent {
  id: number;
  name?: string | null;
  description?: string | null;
  startTime?: dayjs.Dayjs | null;
  endTime?: dayjs.Dayjs | null;
  voting?: string | null;
  importSource?: SourceType | null;
  importUrl?: string | null;
  location?: Pick<ILocation, 'id'> | null;
  users?: Pick<IAppUser, 'id'>[] | null;
  calendar?: Pick<ICalendar, 'id'> | null;
  eventTag?: Pick<IEventTag, 'id'> | null;
  group?: Pick<IUserGroup, 'id'> | null;
}

export type NewEvent = Omit<IEvent, 'id'> & { id: null };
