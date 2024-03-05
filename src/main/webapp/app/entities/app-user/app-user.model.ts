import { ICalendar } from 'app/entities/calendar/calendar.model';
import { ILocation } from 'app/entities/location/location.model';
import { IUserGroup } from 'app/entities/user-group/user-group.model';
import { TransportType } from 'app/entities/enumerations/transport-type.model';

export interface IAppUser {
  id: number;
  name?: string | null;
  password?: string | null;
  icon?: string | null;
  iconContentType?: string | null;
  transportType?: TransportType | null;
  calendar?: Pick<ICalendar, 'id'> | null;
  location?: Pick<ILocation, 'id'> | null;
  friends?: Pick<IAppUser, 'id'>[] | null;
  userGroups?: Pick<IUserGroup, 'id'>[] | null;
  friendOfs?: Pick<IAppUser, 'id'>[] | null;
}

export type NewAppUser = Omit<IAppUser, 'id'> & { id: null };
