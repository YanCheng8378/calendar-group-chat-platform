import { ActivityType } from 'app/entities/enumerations/activity-type.model';

import { IUserGroup, NewUserGroup } from './user-group.model';

export const sampleWithRequiredData: IUserGroup = {
  id: 42880,
  name: 'deposit',
};

export const sampleWithPartialData: IUserGroup = {
  id: 31474,
  name: 'revolutionary Account Bedfordshire',
  description: 'Open-source superstructure',
};

export const sampleWithFullData: IUserGroup = {
  id: 54513,
  name: 'Uruguay',
  description: 'Devolved Savings Borders',
  activityType: ActivityType['Meet'],
};

export const sampleWithNewData: NewUserGroup = {
  name: 'pricing bypassing',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
