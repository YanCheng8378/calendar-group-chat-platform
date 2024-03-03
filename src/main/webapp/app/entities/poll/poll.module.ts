import { NgModule } from '@angular/core';
import { SharedModule } from 'app/shared/shared.module';
import { PollComponent } from './list/poll.component';
import { PollDetailComponent } from './detail/poll-detail.component';
import { PollUpdateComponent } from './update/poll-update.component';
import { PollDeleteDialogComponent } from './delete/poll-delete-dialog.component';
import { PollRoutingModule } from './route/poll-routing.module';

@NgModule({
  imports: [SharedModule, PollRoutingModule],
  declarations: [PollComponent, PollDetailComponent, PollUpdateComponent, PollDeleteDialogComponent],
})
export class PollModule {}
