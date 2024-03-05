import dayjs from 'dayjs/esm';

import { IPoll, NewPoll } from './poll.model';

export const sampleWithRequiredData: IPoll = {
  id: 75693,
  title: 'AI Pound embrace',
};

export const sampleWithPartialData: IPoll = {
  id: 17129,
  pollId: 62554,
  title: 'Fresh',
  startTime: dayjs('2024-03-04T06:16'),
};

export const sampleWithFullData: IPoll = {
  id: 14242,
  pollId: 28083,
  title: 'interactive blue Borders',
  description: 'Jewelery redundant multi-byte',
  startTime: dayjs('2024-03-04T12:08'),
  endTime: dayjs('2024-03-04T13:03'),
};

export const sampleWithNewData: NewPoll = {
  title: 'Configuration',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
