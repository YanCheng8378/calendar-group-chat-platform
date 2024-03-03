import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { PollComponent } from '../list/poll.component';
import { PollDetailComponent } from '../detail/poll-detail.component';
import { PollUpdateComponent } from '../update/poll-update.component';
import { PollRoutingResolveService } from './poll-routing-resolve.service';
import { ASC } from 'app/config/navigation.constants';

const pollRoute: Routes = [
  {
    path: '',
    component: PollComponent,
    data: {
      defaultSort: 'id,' + ASC,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: PollDetailComponent,
    resolve: {
      poll: PollRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: PollUpdateComponent,
    resolve: {
      poll: PollRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: PollUpdateComponent,
    resolve: {
      poll: PollRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(pollRoute)],
  exports: [RouterModule],
})
export class PollRoutingModule {}
