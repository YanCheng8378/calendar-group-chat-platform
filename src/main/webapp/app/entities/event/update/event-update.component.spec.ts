import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, Subject, from } from 'rxjs';

import { EventFormService } from './event-form.service';
import { EventService } from '../service/event.service';
import { IEvent } from '../event.model';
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

import { EventUpdateComponent } from './event-update.component';

describe('Event Management Update Component', () => {
  let comp: EventUpdateComponent;
  let fixture: ComponentFixture<EventUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let eventFormService: EventFormService;
  let eventService: EventService;
  let locationService: LocationService;
  let appUserService: AppUserService;
  let calendarService: CalendarService;
  let eventTagService: EventTagService;
  let userGroupService: UserGroupService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes([])],
      declarations: [EventUpdateComponent],
      providers: [
        FormBuilder,
        {
          provide: ActivatedRoute,
          useValue: {
            params: from([{}]),
          },
        },
      ],
    })
      .overrideTemplate(EventUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(EventUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    eventFormService = TestBed.inject(EventFormService);
    eventService = TestBed.inject(EventService);
    locationService = TestBed.inject(LocationService);
    appUserService = TestBed.inject(AppUserService);
    calendarService = TestBed.inject(CalendarService);
    eventTagService = TestBed.inject(EventTagService);
    userGroupService = TestBed.inject(UserGroupService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call Location query and add missing value', () => {
      const event: IEvent = { id: 456 };
      const location: ILocation = { id: 42887 };
      event.location = location;

      const locationCollection: ILocation[] = [{ id: 91552 }];
      jest.spyOn(locationService, 'query').mockReturnValue(of(new HttpResponse({ body: locationCollection })));
      const additionalLocations = [location];
      const expectedCollection: ILocation[] = [...additionalLocations, ...locationCollection];
      jest.spyOn(locationService, 'addLocationToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ event });
      comp.ngOnInit();

      expect(locationService.query).toHaveBeenCalled();
      expect(locationService.addLocationToCollectionIfMissing).toHaveBeenCalledWith(
        locationCollection,
        ...additionalLocations.map(expect.objectContaining)
      );
      expect(comp.locationsSharedCollection).toEqual(expectedCollection);
    });

    it('Should call AppUser query and add missing value', () => {
      const event: IEvent = { id: 456 };
      const users: IAppUser[] = [{ id: 74968 }];
      event.users = users;

      const appUserCollection: IAppUser[] = [{ id: 24172 }];
      jest.spyOn(appUserService, 'query').mockReturnValue(of(new HttpResponse({ body: appUserCollection })));
      const additionalAppUsers = [...users];
      const expectedCollection: IAppUser[] = [...additionalAppUsers, ...appUserCollection];
      jest.spyOn(appUserService, 'addAppUserToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ event });
      comp.ngOnInit();

      expect(appUserService.query).toHaveBeenCalled();
      expect(appUserService.addAppUserToCollectionIfMissing).toHaveBeenCalledWith(
        appUserCollection,
        ...additionalAppUsers.map(expect.objectContaining)
      );
      expect(comp.appUsersSharedCollection).toEqual(expectedCollection);
    });

    it('Should call Calendar query and add missing value', () => {
      const event: IEvent = { id: 456 };
      const calendar: ICalendar = { id: 15210 };
      event.calendar = calendar;

      const calendarCollection: ICalendar[] = [{ id: 88378 }];
      jest.spyOn(calendarService, 'query').mockReturnValue(of(new HttpResponse({ body: calendarCollection })));
      const additionalCalendars = [calendar];
      const expectedCollection: ICalendar[] = [...additionalCalendars, ...calendarCollection];
      jest.spyOn(calendarService, 'addCalendarToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ event });
      comp.ngOnInit();

      expect(calendarService.query).toHaveBeenCalled();
      expect(calendarService.addCalendarToCollectionIfMissing).toHaveBeenCalledWith(
        calendarCollection,
        ...additionalCalendars.map(expect.objectContaining)
      );
      expect(comp.calendarsSharedCollection).toEqual(expectedCollection);
    });

    it('Should call EventTag query and add missing value', () => {
      const event: IEvent = { id: 456 };
      const eventTag: IEventTag = { id: 3624 };
      event.eventTag = eventTag;

      const eventTagCollection: IEventTag[] = [{ id: 10156 }];
      jest.spyOn(eventTagService, 'query').mockReturnValue(of(new HttpResponse({ body: eventTagCollection })));
      const additionalEventTags = [eventTag];
      const expectedCollection: IEventTag[] = [...additionalEventTags, ...eventTagCollection];
      jest.spyOn(eventTagService, 'addEventTagToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ event });
      comp.ngOnInit();

      expect(eventTagService.query).toHaveBeenCalled();
      expect(eventTagService.addEventTagToCollectionIfMissing).toHaveBeenCalledWith(
        eventTagCollection,
        ...additionalEventTags.map(expect.objectContaining)
      );
      expect(comp.eventTagsSharedCollection).toEqual(expectedCollection);
    });

    it('Should call UserGroup query and add missing value', () => {
      const event: IEvent = { id: 456 };
      const group: IUserGroup = { id: 68153 };
      event.group = group;

      const userGroupCollection: IUserGroup[] = [{ id: 89565 }];
      jest.spyOn(userGroupService, 'query').mockReturnValue(of(new HttpResponse({ body: userGroupCollection })));
      const additionalUserGroups = [group];
      const expectedCollection: IUserGroup[] = [...additionalUserGroups, ...userGroupCollection];
      jest.spyOn(userGroupService, 'addUserGroupToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ event });
      comp.ngOnInit();

      expect(userGroupService.query).toHaveBeenCalled();
      expect(userGroupService.addUserGroupToCollectionIfMissing).toHaveBeenCalledWith(
        userGroupCollection,
        ...additionalUserGroups.map(expect.objectContaining)
      );
      expect(comp.userGroupsSharedCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const event: IEvent = { id: 456 };
      const location: ILocation = { id: 66855 };
      event.location = location;
      const user: IAppUser = { id: 27729 };
      event.users = [user];
      const calendar: ICalendar = { id: 49988 };
      event.calendar = calendar;
      const eventTag: IEventTag = { id: 90843 };
      event.eventTag = eventTag;
      const group: IUserGroup = { id: 97618 };
      event.group = group;

      activatedRoute.data = of({ event });
      comp.ngOnInit();

      expect(comp.locationsSharedCollection).toContain(location);
      expect(comp.appUsersSharedCollection).toContain(user);
      expect(comp.calendarsSharedCollection).toContain(calendar);
      expect(comp.eventTagsSharedCollection).toContain(eventTag);
      expect(comp.userGroupsSharedCollection).toContain(group);
      expect(comp.event).toEqual(event);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IEvent>>();
      const event = { id: 123 };
      jest.spyOn(eventFormService, 'getEvent').mockReturnValue(event);
      jest.spyOn(eventService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ event });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: event }));
      saveSubject.complete();

      // THEN
      expect(eventFormService.getEvent).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(eventService.update).toHaveBeenCalledWith(expect.objectContaining(event));
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IEvent>>();
      const event = { id: 123 };
      jest.spyOn(eventFormService, 'getEvent').mockReturnValue({ id: null });
      jest.spyOn(eventService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ event: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: event }));
      saveSubject.complete();

      // THEN
      expect(eventFormService.getEvent).toHaveBeenCalled();
      expect(eventService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IEvent>>();
      const event = { id: 123 };
      jest.spyOn(eventService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ event });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(eventService.update).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareLocation', () => {
      it('Should forward to locationService', () => {
        const entity = { id: 123 };
        const entity2 = { id: 456 };
        jest.spyOn(locationService, 'compareLocation');
        comp.compareLocation(entity, entity2);
        expect(locationService.compareLocation).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareAppUser', () => {
      it('Should forward to appUserService', () => {
        const entity = { id: 123 };
        const entity2 = { id: 456 };
        jest.spyOn(appUserService, 'compareAppUser');
        comp.compareAppUser(entity, entity2);
        expect(appUserService.compareAppUser).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareCalendar', () => {
      it('Should forward to calendarService', () => {
        const entity = { id: 123 };
        const entity2 = { id: 456 };
        jest.spyOn(calendarService, 'compareCalendar');
        comp.compareCalendar(entity, entity2);
        expect(calendarService.compareCalendar).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareEventTag', () => {
      it('Should forward to eventTagService', () => {
        const entity = { id: 123 };
        const entity2 = { id: 456 };
        jest.spyOn(eventTagService, 'compareEventTag');
        comp.compareEventTag(entity, entity2);
        expect(eventTagService.compareEventTag).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareUserGroup', () => {
      it('Should forward to userGroupService', () => {
        const entity = { id: 123 };
        const entity2 = { id: 456 };
        jest.spyOn(userGroupService, 'compareUserGroup');
        comp.compareUserGroup(entity, entity2);
        expect(userGroupService.compareUserGroup).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
