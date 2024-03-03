import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import { EventTagFormService, EventTagFormGroup } from './event-tag-form.service';
import { IEventTag } from '../event-tag.model';
import { EventTagService } from '../service/event-tag.service';
import { ICalendar } from 'app/entities/calendar/calendar.model';
import { CalendarService } from 'app/entities/calendar/service/calendar.service';

@Component({
  selector: 'jhi-event-tag-update',
  templateUrl: './event-tag-update.component.html',
})
export class EventTagUpdateComponent implements OnInit {
  isSaving = false;
  eventTag: IEventTag | null = null;

  calendarsSharedCollection: ICalendar[] = [];

  editForm: EventTagFormGroup = this.eventTagFormService.createEventTagFormGroup();

  constructor(
    protected eventTagService: EventTagService,
    protected eventTagFormService: EventTagFormService,
    protected calendarService: CalendarService,
    protected activatedRoute: ActivatedRoute
  ) {}

  compareCalendar = (o1: ICalendar | null, o2: ICalendar | null): boolean => this.calendarService.compareCalendar(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ eventTag }) => {
      this.eventTag = eventTag;
      if (eventTag) {
        this.updateForm(eventTag);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const eventTag = this.eventTagFormService.getEventTag(this.editForm);
    if (eventTag.id !== null) {
      this.subscribeToSaveResponse(this.eventTagService.update(eventTag));
    } else {
      this.subscribeToSaveResponse(this.eventTagService.create(eventTag));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IEventTag>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(eventTag: IEventTag): void {
    this.eventTag = eventTag;
    this.eventTagFormService.resetForm(this.editForm, eventTag);

    this.calendarsSharedCollection = this.calendarService.addCalendarToCollectionIfMissing<ICalendar>(
      this.calendarsSharedCollection,
      eventTag.calendar
    );
  }

  protected loadRelationshipsOptions(): void {
    this.calendarService
      .query()
      .pipe(map((res: HttpResponse<ICalendar[]>) => res.body ?? []))
      .pipe(
        map((calendars: ICalendar[]) =>
          this.calendarService.addCalendarToCollectionIfMissing<ICalendar>(calendars, this.eventTag?.calendar)
        )
      )
      .subscribe((calendars: ICalendar[]) => (this.calendarsSharedCollection = calendars));
  }
}
