import dayjs from 'dayjs/esm';

import { IEvent, NewEvent } from './event.model';

export const sampleWithRequiredData: IEvent = {
  id: 63022,
};

export const sampleWithPartialData: IEvent = {
  id: 50740,
  location: 'Games',
  startTime: dayjs('2024-03-03T16:32'),
};

export const sampleWithFullData: IEvent = {
  id: 28577,
  name: 'Maryland withdrawal indigo',
  description: 'Account',
  location: 'Personal deposit sky',
  voting: 'paradigm transmit generation',
  startTime: dayjs('2024-03-03T12:17'),
  endTime: dayjs('2024-03-02T20:31'),
};

export const sampleWithNewData: NewEvent = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
