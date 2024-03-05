import { ServiceType } from 'app/entities/enumerations/service-type.model';

import { IExternalCalendarService, NewExternalCalendarService } from './external-calendar-service.model';

export const sampleWithRequiredData: IExternalCalendarService = {
  id: 35401,
};

export const sampleWithPartialData: IExternalCalendarService = {
  id: 11106,
  clientId: 'panel Generic Mozambique',
  refreshToken: 'Facilitator',
};

export const sampleWithFullData: IExternalCalendarService = {
  id: 54205,
  serviceType: ServiceType['Outlook'],
  clientId: 'Kip driver optimize',
  clientSecret: 'scalable',
  refreshToken: 'Bond Chips AI',
  accessToken: 'Team-oriented sensor Massachusetts',
};

export const sampleWithNewData: NewExternalCalendarService = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
