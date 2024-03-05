import { ServiceType } from 'app/entities/enumerations/service-type.model';

export interface IExternalCalendarService {
  id: number;
  serviceType?: ServiceType | null;
  clientId?: string | null;
  clientSecret?: string | null;
  refreshToken?: string | null;
  accessToken?: string | null;
}

export type NewExternalCalendarService = Omit<IExternalCalendarService, 'id'> & { id: null };
