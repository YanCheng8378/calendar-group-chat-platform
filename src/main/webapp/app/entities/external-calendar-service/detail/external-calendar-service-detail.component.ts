import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IExternalCalendarService } from '../external-calendar-service.model';

@Component({
  selector: 'jhi-external-calendar-service-detail',
  templateUrl: './external-calendar-service-detail.component.html',
})
export class ExternalCalendarServiceDetailComponent implements OnInit {
  externalCalendarService: IExternalCalendarService | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ externalCalendarService }) => {
      this.externalCalendarService = externalCalendarService;
    });
  }

  previousState(): void {
    window.history.back();
  }
}
