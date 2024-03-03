import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, Subject, from } from 'rxjs';

import { UserGroupFormService } from './user-group-form.service';
import { UserGroupService } from '../service/user-group.service';
import { IUserGroup } from '../user-group.model';
import { ICalendar } from 'app/entities/calendar/calendar.model';
import { CalendarService } from 'app/entities/calendar/service/calendar.service';
import { IAppUser } from 'app/entities/app-user/app-user.model';
import { AppUserService } from 'app/entities/app-user/service/app-user.service';

import { UserGroupUpdateComponent } from './user-group-update.component';

describe('UserGroup Management Update Component', () => {
  let comp: UserGroupUpdateComponent;
  let fixture: ComponentFixture<UserGroupUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let userGroupFormService: UserGroupFormService;
  let userGroupService: UserGroupService;
  let calendarService: CalendarService;
  let appUserService: AppUserService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes([])],
      declarations: [UserGroupUpdateComponent],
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
      .overrideTemplate(UserGroupUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(UserGroupUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    userGroupFormService = TestBed.inject(UserGroupFormService);
    userGroupService = TestBed.inject(UserGroupService);
    calendarService = TestBed.inject(CalendarService);
    appUserService = TestBed.inject(AppUserService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call Calendar query and add missing value', () => {
      const userGroup: IUserGroup = { id: 456 };
      const calendar: ICalendar = { id: 82503 };
      userGroup.calendar = calendar;

      const calendarCollection: ICalendar[] = [{ id: 46203 }];
      jest.spyOn(calendarService, 'query').mockReturnValue(of(new HttpResponse({ body: calendarCollection })));
      const additionalCalendars = [calendar];
      const expectedCollection: ICalendar[] = [...additionalCalendars, ...calendarCollection];
      jest.spyOn(calendarService, 'addCalendarToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ userGroup });
      comp.ngOnInit();

      expect(calendarService.query).toHaveBeenCalled();
      expect(calendarService.addCalendarToCollectionIfMissing).toHaveBeenCalledWith(
        calendarCollection,
        ...additionalCalendars.map(expect.objectContaining)
      );
      expect(comp.calendarsSharedCollection).toEqual(expectedCollection);
    });

    it('Should call AppUser query and add missing value', () => {
      const userGroup: IUserGroup = { id: 456 };
      const admin: IAppUser = { id: 53591 };
      userGroup.admin = admin;
      const users: IAppUser[] = [{ id: 6472 }];
      userGroup.users = users;

      const appUserCollection: IAppUser[] = [{ id: 71619 }];
      jest.spyOn(appUserService, 'query').mockReturnValue(of(new HttpResponse({ body: appUserCollection })));
      const additionalAppUsers = [admin, ...users];
      const expectedCollection: IAppUser[] = [...additionalAppUsers, ...appUserCollection];
      jest.spyOn(appUserService, 'addAppUserToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ userGroup });
      comp.ngOnInit();

      expect(appUserService.query).toHaveBeenCalled();
      expect(appUserService.addAppUserToCollectionIfMissing).toHaveBeenCalledWith(
        appUserCollection,
        ...additionalAppUsers.map(expect.objectContaining)
      );
      expect(comp.appUsersSharedCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const userGroup: IUserGroup = { id: 456 };
      const calendar: ICalendar = { id: 60489 };
      userGroup.calendar = calendar;
      const admin: IAppUser = { id: 54229 };
      userGroup.admin = admin;
      const user: IAppUser = { id: 9636 };
      userGroup.users = [user];

      activatedRoute.data = of({ userGroup });
      comp.ngOnInit();

      expect(comp.calendarsSharedCollection).toContain(calendar);
      expect(comp.appUsersSharedCollection).toContain(admin);
      expect(comp.appUsersSharedCollection).toContain(user);
      expect(comp.userGroup).toEqual(userGroup);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IUserGroup>>();
      const userGroup = { id: 123 };
      jest.spyOn(userGroupFormService, 'getUserGroup').mockReturnValue(userGroup);
      jest.spyOn(userGroupService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ userGroup });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: userGroup }));
      saveSubject.complete();

      // THEN
      expect(userGroupFormService.getUserGroup).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(userGroupService.update).toHaveBeenCalledWith(expect.objectContaining(userGroup));
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IUserGroup>>();
      const userGroup = { id: 123 };
      jest.spyOn(userGroupFormService, 'getUserGroup').mockReturnValue({ id: null });
      jest.spyOn(userGroupService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ userGroup: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: userGroup }));
      saveSubject.complete();

      // THEN
      expect(userGroupFormService.getUserGroup).toHaveBeenCalled();
      expect(userGroupService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IUserGroup>>();
      const userGroup = { id: 123 };
      jest.spyOn(userGroupService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ userGroup });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(userGroupService.update).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareCalendar', () => {
      it('Should forward to calendarService', () => {
        const entity = { id: 123 };
        const entity2 = { id: 456 };
        jest.spyOn(calendarService, 'compareCalendar');
        comp.compareCalendar(entity, entity2);
        expect(calendarService.compareCalendar).toHaveBeenCalledWith(entity, entity2);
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
  });
});
