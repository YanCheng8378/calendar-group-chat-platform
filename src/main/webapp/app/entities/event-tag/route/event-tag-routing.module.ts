import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { EventTagComponent } from '../list/event-tag.component';
import { EventTagDetailComponent } from '../detail/event-tag-detail.component';
import { EventTagUpdateComponent } from '../update/event-tag-update.component';
import { EventTagRoutingResolveService } from './event-tag-routing-resolve.service';
import { ASC } from 'app/config/navigation.constants';

const eventTagRoute: Routes = [
  {
    path: '',
    component: EventTagComponent,
    data: {
      defaultSort: 'id,' + ASC,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: EventTagDetailComponent,
    resolve: {
      eventTag: EventTagRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: EventTagUpdateComponent,
    resolve: {
      eventTag: EventTagRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: EventTagUpdateComponent,
    resolve: {
      eventTag: EventTagRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(eventTagRoute)],
  exports: [RouterModule],
})
export class EventTagRoutingModule {}
