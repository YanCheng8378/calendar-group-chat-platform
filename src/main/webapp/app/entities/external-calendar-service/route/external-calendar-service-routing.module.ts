import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ExternalCalendarServiceComponent } from '../list/external-calendar-service.component';
import { ExternalCalendarServiceDetailComponent } from '../detail/external-calendar-service-detail.component';
import { ExternalCalendarServiceUpdateComponent } from '../update/external-calendar-service-update.component';
import { ExternalCalendarServiceRoutingResolveService } from './external-calendar-service-routing-resolve.service';
import { ASC } from 'app/config/navigation.constants';

const externalCalendarServiceRoute: Routes = [
  {
    path: '',
    component: ExternalCalendarServiceComponent,
    data: {
      defaultSort: 'id,' + ASC,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: ExternalCalendarServiceDetailComponent,
    resolve: {
      externalCalendarService: ExternalCalendarServiceRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: ExternalCalendarServiceUpdateComponent,
    resolve: {
      externalCalendarService: ExternalCalendarServiceRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: ExternalCalendarServiceUpdateComponent,
    resolve: {
      externalCalendarService: ExternalCalendarServiceRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(externalCalendarServiceRoute)],
  exports: [RouterModule],
})
export class ExternalCalendarServiceRoutingModule {}
