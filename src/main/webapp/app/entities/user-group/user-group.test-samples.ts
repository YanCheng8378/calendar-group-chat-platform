import { ActivityType } from 'app/entities/enumerations/activity-type.model';

import { IUserGroup, NewUserGroup } from './user-group.model';

export const sampleWithRequiredData: IUserGroup = {
  id: 42880,
};

export const sampleWithPartialData: IUserGroup = {
  id: 5988,
  description: 'Plastic revolutionary Account',
};

export const sampleWithFullData: IUserGroup = {
  id: 51520,
  name: 'harness',
  description: 'Bedfordshire Awesome',
  activityType: ActivityType['Learning'],
};

export const sampleWithNewData: NewUserGroup = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
