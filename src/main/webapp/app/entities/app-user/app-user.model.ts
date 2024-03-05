import { ICalendar } from 'app/entities/calendar/calendar.model';
import { IExternalCalendarService } from 'app/entities/external-calendar-service/external-calendar-service.model';
import { ILocation } from 'app/entities/location/location.model';
import { IUserGroup } from 'app/entities/user-group/user-group.model';
import { IEvent } from 'app/entities/event/event.model';
import { TransportType } from 'app/entities/enumerations/transport-type.model';

export interface IAppUser {
  id: number;
  name?: string | null;
  password?: string | null;
  icon?: string | null;
  iconContentType?: string | null;
  transportType?: TransportType | null;
  calendar?: Pick<ICalendar, 'id'> | null;
  externalCalendarService?: Pick<IExternalCalendarService, 'id'> | null;
  location?: Pick<ILocation, 'id'> | null;
  friends?: Pick<IAppUser, 'id'>[] | null;
  userGroups?: Pick<IUserGroup, 'id'>[] | null;
  friendOfs?: Pick<IAppUser, 'id'>[] | null;
  events?: Pick<IEvent, 'id'>[] | null;
}

export type NewAppUser = Omit<IAppUser, 'id'> & { id: null };
