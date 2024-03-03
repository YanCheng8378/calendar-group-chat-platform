import dayjs from 'dayjs/esm';

import { WeatherType } from 'app/entities/enumerations/weather-type.model';

import { IWeather, NewWeather } from './weather.model';

export const sampleWithRequiredData: IWeather = {
  id: 43641,
};

export const sampleWithPartialData: IWeather = {
  id: 75197,
  startTime: dayjs('2024-03-03T09:55'),
  endTime: dayjs('2024-03-02T17:07'),
  rainfall: 34261,
  weatherType: WeatherType['ModerateRain'],
};

export const sampleWithFullData: IWeather = {
  id: 84468,
  location: 'calculating Berkshire orchid',
  startTime: dayjs('2024-03-03T06:47'),
  endTime: dayjs('2024-03-03T06:55'),
  rainfall: 16404,
  precipitationProbability: 78475,
  weatherType: WeatherType['LightRain'],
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
