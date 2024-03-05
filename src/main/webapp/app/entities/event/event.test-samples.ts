import dayjs from 'dayjs/esm';

import { SourceType } from 'app/entities/enumerations/source-type.model';

import { IEvent, NewEvent } from './event.model';

export const sampleWithRequiredData: IEvent = {
  id: 63022,
};

export const sampleWithPartialData: IEvent = {
  id: 13579,
  startTime: dayjs('2024-03-04T17:19'),
  voting: 'red',
  importUrl: 'Maryland withdrawal indigo',
};

export const sampleWithFullData: IEvent = {
  id: 14033,
  name: 'Outdoors Personal',
  description: 'Expanded Barbuda',
  startTime: dayjs('2024-03-04T10:31'),
  endTime: dayjs('2024-03-04T00:52'),
  voting: 'transmit generation fuchsia',
  importSource: SourceType['Google'],
  importUrl: 'open mint Locks',
};

export const sampleWithNewData: NewEvent = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
