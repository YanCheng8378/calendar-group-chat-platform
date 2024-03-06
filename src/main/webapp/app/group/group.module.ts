import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GroupComponent } from './group.component';
import { GroupsRoutingModule } from './group-routing.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ChatBoxComponent } from './chat-box/chat-box.component';
import { FormsModule } from '@angular/forms';
import { NewCalendarComponent } from '../new-calendar/new-calendar.component';
import { GroupCalendarComponent } from '../group-calendar/group-calendar.component';

@NgModule({
  declarations: [GroupComponent, ChatBoxComponent, NewCalendarComponent, GroupCalendarComponent],
  imports: [FormsModule, CommonModule, GroupsRoutingModule, FontAwesomeModule],
})
export class GroupsModule {}
