import { ILocation, NewLocation } from './location.model';

export const sampleWithRequiredData: ILocation = {
  id: 91847,
};

export const sampleWithPartialData: ILocation = {
  id: 93501,
  map: 8097,
  lat: 66070,
};

export const sampleWithFullData: ILocation = {
  id: 73848,
  name: 'Beauty open 1080p',
  map: 91491,
  lat: 70552,
  lon: 58255,
};

export const sampleWithNewData: NewLocation = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
