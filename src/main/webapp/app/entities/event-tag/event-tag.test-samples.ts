import { IEventTag, NewEventTag } from './event-tag.model';

export const sampleWithRequiredData: IEventTag = {
  id: 67438,
};

export const sampleWithPartialData: IEventTag = {
  id: 32309,
  colour: 'transmitting',
};

export const sampleWithFullData: IEventTag = {
  id: 86923,
  name: 'Computer',
  colour: 'clicks-and-mortar Soft Dobra',
};

export const sampleWithNewData: NewEventTag = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
