import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GroupComponent } from './group.component';
import { GroupsRoutingModule } from './group-routing.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ChatBoxComponent } from './chat-box/chat-box.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [GroupComponent, ChatBoxComponent],
  imports: [FormsModule, CommonModule, GroupsRoutingModule, FontAwesomeModule],
})
export class GroupsModule {}
