import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, Subject, from } from 'rxjs';

import { VoteFormService } from './vote-form.service';
import { VoteService } from '../service/vote.service';
import { IVote } from '../vote.model';
import { IAppUser } from 'app/entities/app-user/app-user.model';
import { AppUserService } from 'app/entities/app-user/service/app-user.service';
import { IVoteOption } from 'app/entities/vote-option/vote-option.model';
import { VoteOptionService } from 'app/entities/vote-option/service/vote-option.service';

import { VoteUpdateComponent } from './vote-update.component';

describe('Vote Management Update Component', () => {
  let comp: VoteUpdateComponent;
  let fixture: ComponentFixture<VoteUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let voteFormService: VoteFormService;
  let voteService: VoteService;
  let appUserService: AppUserService;
  let voteOptionService: VoteOptionService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes([])],
      declarations: [VoteUpdateComponent],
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
      .overrideTemplate(VoteUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(VoteUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    voteFormService = TestBed.inject(VoteFormService);
    voteService = TestBed.inject(VoteService);
    appUserService = TestBed.inject(AppUserService);
    voteOptionService = TestBed.inject(VoteOptionService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call AppUser query and add missing value', () => {
      const vote: IVote = { id: 456 };
      const user: IAppUser = { id: 83666 };
      vote.user = user;

      const appUserCollection: IAppUser[] = [{ id: 16916 }];
      jest.spyOn(appUserService, 'query').mockReturnValue(of(new HttpResponse({ body: appUserCollection })));
      const additionalAppUsers = [user];
      const expectedCollection: IAppUser[] = [...additionalAppUsers, ...appUserCollection];
      jest.spyOn(appUserService, 'addAppUserToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ vote });
      comp.ngOnInit();

      expect(appUserService.query).toHaveBeenCalled();
      expect(appUserService.addAppUserToCollectionIfMissing).toHaveBeenCalledWith(
        appUserCollection,
        ...additionalAppUsers.map(expect.objectContaining)
      );
      expect(comp.appUsersSharedCollection).toEqual(expectedCollection);
    });

    it('Should call VoteOption query and add missing value', () => {
      const vote: IVote = { id: 456 };
      const voteOption: IVoteOption = { id: 59431 };
      vote.voteOption = voteOption;

      const voteOptionCollection: IVoteOption[] = [{ id: 67007 }];
      jest.spyOn(voteOptionService, 'query').mockReturnValue(of(new HttpResponse({ body: voteOptionCollection })));
      const additionalVoteOptions = [voteOption];
      const expectedCollection: IVoteOption[] = [...additionalVoteOptions, ...voteOptionCollection];
      jest.spyOn(voteOptionService, 'addVoteOptionToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ vote });
      comp.ngOnInit();

      expect(voteOptionService.query).toHaveBeenCalled();
      expect(voteOptionService.addVoteOptionToCollectionIfMissing).toHaveBeenCalledWith(
        voteOptionCollection,
        ...additionalVoteOptions.map(expect.objectContaining)
      );
      expect(comp.voteOptionsSharedCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const vote: IVote = { id: 456 };
      const user: IAppUser = { id: 15389 };
      vote.user = user;
      const voteOption: IVoteOption = { id: 79342 };
      vote.voteOption = voteOption;

      activatedRoute.data = of({ vote });
      comp.ngOnInit();

      expect(comp.appUsersSharedCollection).toContain(user);
      expect(comp.voteOptionsSharedCollection).toContain(voteOption);
      expect(comp.vote).toEqual(vote);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IVote>>();
      const vote = { id: 123 };
      jest.spyOn(voteFormService, 'getVote').mockReturnValue(vote);
      jest.spyOn(voteService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ vote });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: vote }));
      saveSubject.complete();

      // THEN
      expect(voteFormService.getVote).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(voteService.update).toHaveBeenCalledWith(expect.objectContaining(vote));
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IVote>>();
      const vote = { id: 123 };
      jest.spyOn(voteFormService, 'getVote').mockReturnValue({ id: null });
      jest.spyOn(voteService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ vote: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: vote }));
      saveSubject.complete();

      // THEN
      expect(voteFormService.getVote).toHaveBeenCalled();
      expect(voteService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IVote>>();
      const vote = { id: 123 };
      jest.spyOn(voteService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ vote });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(voteService.update).toHaveBeenCalled();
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

    describe('compareVoteOption', () => {
      it('Should forward to voteOptionService', () => {
        const entity = { id: 123 };
        const entity2 = { id: 456 };
        jest.spyOn(voteOptionService, 'compareVoteOption');
        comp.compareVoteOption(entity, entity2);
        expect(voteOptionService.compareVoteOption).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
