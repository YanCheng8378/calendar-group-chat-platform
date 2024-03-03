import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, Subject, from } from 'rxjs';

import { PollFormService } from './poll-form.service';
import { PollService } from '../service/poll.service';
import { IPoll } from '../poll.model';
import { IAppUser } from 'app/entities/app-user/app-user.model';
import { AppUserService } from 'app/entities/app-user/service/app-user.service';

import { PollUpdateComponent } from './poll-update.component';

describe('Poll Management Update Component', () => {
  let comp: PollUpdateComponent;
  let fixture: ComponentFixture<PollUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let pollFormService: PollFormService;
  let pollService: PollService;
  let appUserService: AppUserService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes([])],
      declarations: [PollUpdateComponent],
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
      .overrideTemplate(PollUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(PollUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    pollFormService = TestBed.inject(PollFormService);
    pollService = TestBed.inject(PollService);
    appUserService = TestBed.inject(AppUserService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call AppUser query and add missing value', () => {
      const poll: IPoll = { id: 456 };
      const user: IAppUser = { id: 49194 };
      poll.user = user;

      const appUserCollection: IAppUser[] = [{ id: 32864 }];
      jest.spyOn(appUserService, 'query').mockReturnValue(of(new HttpResponse({ body: appUserCollection })));
      const additionalAppUsers = [user];
      const expectedCollection: IAppUser[] = [...additionalAppUsers, ...appUserCollection];
      jest.spyOn(appUserService, 'addAppUserToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ poll });
      comp.ngOnInit();

      expect(appUserService.query).toHaveBeenCalled();
      expect(appUserService.addAppUserToCollectionIfMissing).toHaveBeenCalledWith(
        appUserCollection,
        ...additionalAppUsers.map(expect.objectContaining)
      );
      expect(comp.appUsersSharedCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const poll: IPoll = { id: 456 };
      const user: IAppUser = { id: 67862 };
      poll.user = user;

      activatedRoute.data = of({ poll });
      comp.ngOnInit();

      expect(comp.appUsersSharedCollection).toContain(user);
      expect(comp.poll).toEqual(poll);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IPoll>>();
      const poll = { id: 123 };
      jest.spyOn(pollFormService, 'getPoll').mockReturnValue(poll);
      jest.spyOn(pollService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ poll });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: poll }));
      saveSubject.complete();

      // THEN
      expect(pollFormService.getPoll).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(pollService.update).toHaveBeenCalledWith(expect.objectContaining(poll));
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IPoll>>();
      const poll = { id: 123 };
      jest.spyOn(pollFormService, 'getPoll').mockReturnValue({ id: null });
      jest.spyOn(pollService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ poll: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: poll }));
      saveSubject.complete();

      // THEN
      expect(pollFormService.getPoll).toHaveBeenCalled();
      expect(pollService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IPoll>>();
      const poll = { id: 123 };
      jest.spyOn(pollService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ poll });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(pollService.update).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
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
