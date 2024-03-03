import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IEventTag } from '../event-tag.model';

@Component({
  selector: 'jhi-event-tag-detail',
  templateUrl: './event-tag-detail.component.html',
})
export class EventTagDetailComponent implements OnInit {
  eventTag: IEventTag | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ eventTag }) => {
      this.eventTag = eventTag;
    });
  }

  previousState(): void {
    window.history.back();
  }
}
