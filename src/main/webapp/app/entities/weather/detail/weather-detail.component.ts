import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IWeather } from '../weather.model';
import { DataUtils } from 'app/core/util/data-util.service';

@Component({
  selector: 'jhi-weather-detail',
  templateUrl: './weather-detail.component.html',
})
export class WeatherDetailComponent implements OnInit {
  weather: IWeather | null = null;

  constructor(protected dataUtils: DataUtils, protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ weather }) => {
      this.weather = weather;
    });
  }

  byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }

  openFile(base64String: string, contentType: string | null | undefined): void {
    this.dataUtils.openFile(base64String, contentType);
  }

  previousState(): void {
    window.history.back();
  }
}
