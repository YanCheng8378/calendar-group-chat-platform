import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import { EventFormService, EventFormGroup } from './event-form.service';
import { IEvent } from '../event.model';
import { EventService } from '../service/event.service';
import { ILocation } from 'app/entities/location/location.model';
import { LocationService } from 'app/entities/location/service/location.service';
import { IAppUser } from 'app/entities/app-user/app-user.model';
import { AppUserService } from 'app/entities/app-user/service/app-user.service';
import { ICalendar } from 'app/entities/calendar/calendar.model';
import { CalendarService } from 'app/entities/calendar/service/calendar.service';
import { IEventTag } from 'app/entities/event-tag/event-tag.model';
import { EventTagService } from 'app/entities/event-tag/service/event-tag.service';
import { IUserGroup } from 'app/entities/user-group/user-group.model';
import { UserGroupService } from 'app/entities/user-group/service/user-group.service';
import { SourceType } from 'app/entities/enumerations/source-type.model';

@Component({
  selector: 'jhi-event-update',
  templateUrl: './event-update.component.html',
})
export class EventUpdateComponent implements OnInit {
  isSaving = false;
  event: IEvent | null = null;
  sourceTypeValues = Object.keys(SourceType);

  locationsSharedCollection: ILocation[] = [];
  appUsersSharedCollection: IAppUser[] = [];
  calendarsSharedCollection: ICalendar[] = [];
  eventTagsSharedCollection: IEventTag[] = [];
  userGroupsSharedCollection: IUserGroup[] = [];

  editForm: EventFormGroup = this.eventFormService.createEventFormGroup();

  constructor(
    protected eventService: EventService,
    protected eventFormService: EventFormService,
    protected locationService: LocationService,
    protected appUserService: AppUserService,
    protected calendarService: CalendarService,
    protected eventTagService: EventTagService,
    protected userGroupService: UserGroupService,
    protected activatedRoute: ActivatedRoute
  ) {}

  compareLocation = (o1: ILocation | null, o2: ILocation | null): boolean => this.locationService.compareLocation(o1, o2);

  compareAppUser = (o1: IAppUser | null, o2: IAppUser | null): boolean => this.appUserService.compareAppUser(o1, o2);

  compareCalendar = (o1: ICalendar | null, o2: ICalendar | null): boolean => this.calendarService.compareCalendar(o1, o2);

  compareEventTag = (o1: IEventTag | null, o2: IEventTag | null): boolean => this.eventTagService.compareEventTag(o1, o2);

  compareUserGroup = (o1: IUserGroup | null, o2: IUserGroup | null): boolean => this.userGroupService.compareUserGroup(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ event }) => {
      this.event = event;
      if (event) {
        this.updateForm(event);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const event = this.eventFormService.getEvent(this.editForm);
    if (event.id !== null) {
      this.subscribeToSaveResponse(this.eventService.update(event));
    } else {
      this.subscribeToSaveResponse(this.eventService.create(event));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IEvent>>): void {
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

  protected updateForm(event: IEvent): void {
    this.event = event;
    this.eventFormService.resetForm(this.editForm, event);

    this.locationsSharedCollection = this.locationService.addLocationToCollectionIfMissing<ILocation>(
      this.locationsSharedCollection,
      event.location
    );
    this.appUsersSharedCollection = this.appUserService.addAppUserToCollectionIfMissing<IAppUser>(
      this.appUsersSharedCollection,
      ...(event.users ?? [])
    );
    this.calendarsSharedCollection = this.calendarService.addCalendarToCollectionIfMissing<ICalendar>(
      this.calendarsSharedCollection,
      event.calendar
    );
    this.eventTagsSharedCollection = this.eventTagService.addEventTagToCollectionIfMissing<IEventTag>(
      this.eventTagsSharedCollection,
      event.eventTag
    );
    this.userGroupsSharedCollection = this.userGroupService.addUserGroupToCollectionIfMissing<IUserGroup>(
      this.userGroupsSharedCollection,
      event.group
    );
  }

  protected loadRelationshipsOptions(): void {
    this.locationService
      .query()
      .pipe(map((res: HttpResponse<ILocation[]>) => res.body ?? []))
      .pipe(
        map((locations: ILocation[]) => this.locationService.addLocationToCollectionIfMissing<ILocation>(locations, this.event?.location))
      )
      .subscribe((locations: ILocation[]) => (this.locationsSharedCollection = locations));

    this.appUserService
      .query()
      .pipe(map((res: HttpResponse<IAppUser[]>) => res.body ?? []))
      .pipe(
        map((appUsers: IAppUser[]) => this.appUserService.addAppUserToCollectionIfMissing<IAppUser>(appUsers, ...(this.event?.users ?? [])))
      )
      .subscribe((appUsers: IAppUser[]) => (this.appUsersSharedCollection = appUsers));

    this.calendarService
      .query()
      .pipe(map((res: HttpResponse<ICalendar[]>) => res.body ?? []))
      .pipe(
        map((calendars: ICalendar[]) => this.calendarService.addCalendarToCollectionIfMissing<ICalendar>(calendars, this.event?.calendar))
      )
      .subscribe((calendars: ICalendar[]) => (this.calendarsSharedCollection = calendars));

    this.eventTagService
      .query()
      .pipe(map((res: HttpResponse<IEventTag[]>) => res.body ?? []))
      .pipe(
        map((eventTags: IEventTag[]) => this.eventTagService.addEventTagToCollectionIfMissing<IEventTag>(eventTags, this.event?.eventTag))
      )
      .subscribe((eventTags: IEventTag[]) => (this.eventTagsSharedCollection = eventTags));

    this.userGroupService
      .query()
      .pipe(map((res: HttpResponse<IUserGroup[]>) => res.body ?? []))
      .pipe(
        map((userGroups: IUserGroup[]) =>
          this.userGroupService.addUserGroupToCollectionIfMissing<IUserGroup>(userGroups, this.event?.group)
        )
      )
      .subscribe((userGroups: IUserGroup[]) => (this.userGroupsSharedCollection = userGroups));
  }
}
