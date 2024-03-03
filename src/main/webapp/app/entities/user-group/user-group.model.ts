import { ICalendar } from 'app/entities/calendar/calendar.model';
import { IAppUser } from 'app/entities/app-user/app-user.model';
import { ActivityType } from 'app/entities/enumerations/activity-type.model';

export interface IUserGroup {
  id: number;
  name?: string | null;
  description?: string | null;
  activityType?: ActivityType | null;
  calendar?: Pick<ICalendar, 'id'> | null;
  admin?: Pick<IAppUser, 'id'> | null;
  users?: Pick<IAppUser, 'id'>[] | null;
}

export type NewUserGroup = Omit<IUserGroup, 'id'> & { id: null };
