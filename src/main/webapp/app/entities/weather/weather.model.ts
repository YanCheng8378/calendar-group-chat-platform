import dayjs from 'dayjs/esm';
import { ILocation } from 'app/entities/location/location.model';
import { WeatherType } from 'app/entities/enumerations/weather-type.model';

export interface IWeather {
  id: number;
  startTime?: dayjs.Dayjs | null;
  endTime?: dayjs.Dayjs | null;
  rainfall?: number | null;
  precipitationProbability?: number | null;
  weatherType?: WeatherType | null;
  icon?: string | null;
  iconContentType?: string | null;
  location?: Pick<ILocation, 'id'> | null;
}

export type NewWeather = Omit<IWeather, 'id'> & { id: null };
