import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GroupComponent } from './group.component';
import { GroupsRoutingModule } from './group-routing.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@NgModule({
  declarations: [GroupComponent],
  imports: [CommonModule, GroupsRoutingModule, FontAwesomeModule],
})
export class GroupsModule {}
