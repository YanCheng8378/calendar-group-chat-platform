import dayjs from 'dayjs/esm';
import { WeatherType } from 'app/entities/enumerations/weather-type.model';

export interface IWeather {
  id: number;
  location?: string | null;
  startTime?: dayjs.Dayjs | null;
  endTime?: dayjs.Dayjs | null;
  rainfall?: number | null;
  precipitationProbability?: number | null;
  weatherType?: WeatherType | null;
  icon?: string | null;
  iconContentType?: string | null;
}

export type NewWeather = Omit<IWeather, 'id'> & { id: null };
