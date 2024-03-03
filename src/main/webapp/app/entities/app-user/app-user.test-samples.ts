import { TransportType } from 'app/entities/enumerations/transport-type.model';

import { IAppUser, NewAppUser } from './app-user.model';

export const sampleWithRequiredData: IAppUser = {
  id: 1883,
};

export const sampleWithPartialData: IAppUser = {
  id: 49304,
  name: 'Account Supervisor',
  password: 'Health Gloves Granite',
  transportType: TransportType['Transit'],
};

export const sampleWithFullData: IAppUser = {
  id: 93412,
  name: 'Books Square',
  password: 'Practical',
  location: 'application Checking solid',
  icon: '../fake-data/blob/hipster.png',
  iconContentType: 'unknown',
  transportType: TransportType['Cycling'],
};

export const sampleWithNewData: NewAppUser = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
