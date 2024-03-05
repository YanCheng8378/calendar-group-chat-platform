import { NgModule } from '@angular/core';
import { SharedModule } from 'app/shared/shared.module';
import { ExternalCalendarServiceComponent } from './list/external-calendar-service.component';
import { ExternalCalendarServiceDetailComponent } from './detail/external-calendar-service-detail.component';
import { ExternalCalendarServiceUpdateComponent } from './update/external-calendar-service-update.component';
import { ExternalCalendarServiceDeleteDialogComponent } from './delete/external-calendar-service-delete-dialog.component';
import { ExternalCalendarServiceRoutingModule } from './route/external-calendar-service-routing.module';

@NgModule({
  imports: [SharedModule, ExternalCalendarServiceRoutingModule],
  declarations: [
    ExternalCalendarServiceComponent,
    ExternalCalendarServiceDetailComponent,
    ExternalCalendarServiceUpdateComponent,
    ExternalCalendarServiceDeleteDialogComponent,
  ],
})
export class ExternalCalendarServiceModule {}
