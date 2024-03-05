import dayjs from 'dayjs/esm';

import { IEvent, NewEvent } from './event.model';

export const sampleWithRequiredData: IEvent = {
  id: 63022,
};

export const sampleWithPartialData: IEvent = {
  id: 49201,
  voting: 'Steel red',
  endTime: dayjs('2024-03-02T23:21'),
};

export const sampleWithFullData: IEvent = {
  id: 58638,
  name: 'Metal teal',
  description: 'Rubber SAS Officer',
  voting: 'coherent',
  startTime: dayjs('2024-03-03T15:53'),
  endTime: dayjs('2024-03-02T21:36'),
};

export const sampleWithNewData: NewEvent = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
