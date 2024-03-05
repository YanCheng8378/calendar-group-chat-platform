import { Injectable } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { IWeather, NewWeather } from '../weather.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IWeather for edit and NewWeatherFormGroupInput for create.
 */
type WeatherFormGroupInput = IWeather | PartialWithRequiredKeyOf<NewWeather>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IWeather | NewWeather> = Omit<T, 'startTime' | 'endTime'> & {
  startTime?: string | null;
  endTime?: string | null;
};

type WeatherFormRawValue = FormValueOf<IWeather>;

type NewWeatherFormRawValue = FormValueOf<NewWeather>;

type WeatherFormDefaults = Pick<NewWeather, 'id' | 'startTime' | 'endTime'>;

type WeatherFormGroupContent = {
  id: FormControl<WeatherFormRawValue['id'] | NewWeather['id']>;
  startTime: FormControl<WeatherFormRawValue['startTime']>;
  endTime: FormControl<WeatherFormRawValue['endTime']>;
  rainfall: FormControl<WeatherFormRawValue['rainfall']>;
  precipitationProbability: FormControl<WeatherFormRawValue['precipitationProbability']>;
  weatherType: FormControl<WeatherFormRawValue['weatherType']>;
  icon: FormControl<WeatherFormRawValue['icon']>;
  iconContentType: FormControl<WeatherFormRawValue['iconContentType']>;
  location: FormControl<WeatherFormRawValue['location']>;
};

export type WeatherFormGroup = FormGroup<WeatherFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class WeatherFormService {
  createWeatherFormGroup(weather: WeatherFormGroupInput = { id: null }): WeatherFormGroup {
    const weatherRawValue = this.convertWeatherToWeatherRawValue({
      ...this.getFormDefaults(),
      ...weather,
    });
    return new FormGroup<WeatherFormGroupContent>({
      id: new FormControl(
        { value: weatherRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        }
      ),
      startTime: new FormControl(weatherRawValue.startTime),
      endTime: new FormControl(weatherRawValue.endTime),
      rainfall: new FormControl(weatherRawValue.rainfall),
      precipitationProbability: new FormControl(weatherRawValue.precipitationProbability),
      weatherType: new FormControl(weatherRawValue.weatherType),
      icon: new FormControl(weatherRawValue.icon),
      iconContentType: new FormControl(weatherRawValue.iconContentType),
      location: new FormControl(weatherRawValue.location),
    });
  }

  getWeather(form: WeatherFormGroup): IWeather | NewWeather {
    return this.convertWeatherRawValueToWeather(form.getRawValue() as WeatherFormRawValue | NewWeatherFormRawValue);
  }

  resetForm(form: WeatherFormGroup, weather: WeatherFormGroupInput): void {
    const weatherRawValue = this.convertWeatherToWeatherRawValue({ ...this.getFormDefaults(), ...weather });
    form.reset(
      {
        ...weatherRawValue,
        id: { value: weatherRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */
    );
  }

  private getFormDefaults(): WeatherFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      startTime: currentTime,
      endTime: currentTime,
    };
  }

  private convertWeatherRawValueToWeather(rawWeather: WeatherFormRawValue | NewWeatherFormRawValue): IWeather | NewWeather {
    return {
      ...rawWeather,
      startTime: dayjs(rawWeather.startTime, DATE_TIME_FORMAT),
      endTime: dayjs(rawWeather.endTime, DATE_TIME_FORMAT),
    };
  }

  private convertWeatherToWeatherRawValue(
    weather: IWeather | (Partial<NewWeather> & WeatherFormDefaults)
  ): WeatherFormRawValue | PartialWithRequiredKeyOf<NewWeatherFormRawValue> {
    return {
      ...weather,
      startTime: weather.startTime ? weather.startTime.format(DATE_TIME_FORMAT) : undefined,
      endTime: weather.endTime ? weather.endTime.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
