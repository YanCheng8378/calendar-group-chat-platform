import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SharedModule } from 'app/shared/shared.module';
import { HOME_ROUTE } from './home.route';
import { HomeComponent } from './home.component';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FlatpickrModule } from 'angularx-flatpickr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import { CalendarHeaderModule } from '../calendar-header/calendar-header.module';

@NgModule({
  imports: [
    [
      SharedModule,
      RouterModule.forChild([HOME_ROUTE]),
      BrowserAnimationsModule,
      CalendarModule.forRoot({ provide: DateAdapter, useFactory: adapterFactory }),
      CommonModule,
      FormsModule,
      NgbModalModule,
      FlatpickrModule.forRoot(),
      CalendarHeaderModule,
    ],
  ],
  declarations: [HomeComponent],
})
export class HomeModule {}
