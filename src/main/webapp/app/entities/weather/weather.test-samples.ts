import dayjs from 'dayjs/esm';

import { WeatherType } from 'app/entities/enumerations/weather-type.model';

import { IWeather, NewWeather } from './weather.model';

export const sampleWithRequiredData: IWeather = {
  id: 43641,
};

export const sampleWithPartialData: IWeather = {
  id: 40208,
  endTime: dayjs('2024-03-03T23:55'),
  rainfall: 28389,
  precipitationProbability: 98451,
  icon: '../fake-data/blob/hipster.png',
  iconContentType: 'unknown',
};

export const sampleWithFullData: IWeather = {
  id: 34261,
  startTime: dayjs('2024-03-04T09:53'),
  endTime: dayjs('2024-03-03T21:41'),
  rainfall: 77949,
  precipitationProbability: 81637,
  weatherType: WeatherType['ModerateRain'],
  icon: '../fake-data/blob/hipster.png',
  iconContentType: 'unknown',
};

export const sampleWithNewData: NewWeather = {
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
