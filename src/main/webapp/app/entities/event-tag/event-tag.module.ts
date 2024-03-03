import { NgModule } from '@angular/core';
import { SharedModule } from 'app/shared/shared.module';
import { EventTagComponent } from './list/event-tag.component';
import { EventTagDetailComponent } from './detail/event-tag-detail.component';
import { EventTagUpdateComponent } from './update/event-tag-update.component';
import { EventTagDeleteDialogComponent } from './delete/event-tag-delete-dialog.component';
import { EventTagRoutingModule } from './route/event-tag-routing.module';

@NgModule({
  imports: [SharedModule, EventTagRoutingModule],
  declarations: [EventTagComponent, EventTagDetailComponent, EventTagUpdateComponent, EventTagDeleteDialogComponent],
})
export class EventTagModule {}
