import { TransportType } from 'app/entities/enumerations/transport-type.model';

import { IAppUser, NewAppUser } from './app-user.model';

export const sampleWithRequiredData: IAppUser = {
  id: 1883,
};

export const sampleWithPartialData: IAppUser = {
  id: 69266,
  name: 'Borders mobile',
  password: 'Lek hack Liaison',
};

export const sampleWithFullData: IAppUser = {
  id: 62158,
  name: 'Division Books redundant',
  password: 'Mountains',
  icon: '../fake-data/blob/hipster.png',
  iconContentType: 'unknown',
  transportType: TransportType['Walk'],
};

export const sampleWithNewData: NewAppUser = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
