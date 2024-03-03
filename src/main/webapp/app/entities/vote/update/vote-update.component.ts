import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import { VoteFormService, VoteFormGroup } from './vote-form.service';
import { IVote } from '../vote.model';
import { VoteService } from '../service/vote.service';
import { IAppUser } from 'app/entities/app-user/app-user.model';
import { AppUserService } from 'app/entities/app-user/service/app-user.service';
import { IVoteOption } from 'app/entities/vote-option/vote-option.model';
import { VoteOptionService } from 'app/entities/vote-option/service/vote-option.service';

@Component({
  selector: 'jhi-vote-update',
  templateUrl: './vote-update.component.html',
})
export class VoteUpdateComponent implements OnInit {
  isSaving = false;
  vote: IVote | null = null;

  appUsersSharedCollection: IAppUser[] = [];
  voteOptionsSharedCollection: IVoteOption[] = [];

  editForm: VoteFormGroup = this.voteFormService.createVoteFormGroup();

  constructor(
    protected voteService: VoteService,
    protected voteFormService: VoteFormService,
    protected appUserService: AppUserService,
    protected voteOptionService: VoteOptionService,
    protected activatedRoute: ActivatedRoute
  ) {}

  compareAppUser = (o1: IAppUser | null, o2: IAppUser | null): boolean => this.appUserService.compareAppUser(o1, o2);

  compareVoteOption = (o1: IVoteOption | null, o2: IVoteOption | null): boolean => this.voteOptionService.compareVoteOption(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ vote }) => {
      this.vote = vote;
      if (vote) {
        this.updateForm(vote);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const vote = this.voteFormService.getVote(this.editForm);
    if (vote.id !== null) {
      this.subscribeToSaveResponse(this.voteService.update(vote));
    } else {
      this.subscribeToSaveResponse(this.voteService.create(vote));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IVote>>): void {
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

  protected updateForm(vote: IVote): void {
    this.vote = vote;
    this.voteFormService.resetForm(this.editForm, vote);

    this.appUsersSharedCollection = this.appUserService.addAppUserToCollectionIfMissing<IAppUser>(this.appUsersSharedCollection, vote.user);
    this.voteOptionsSharedCollection = this.voteOptionService.addVoteOptionToCollectionIfMissing<IVoteOption>(
      this.voteOptionsSharedCollection,
      vote.voteOption
    );
  }

  protected loadRelationshipsOptions(): void {
    this.appUserService
      .query()
      .pipe(map((res: HttpResponse<IAppUser[]>) => res.body ?? []))
      .pipe(map((appUsers: IAppUser[]) => this.appUserService.addAppUserToCollectionIfMissing<IAppUser>(appUsers, this.vote?.user)))
      .subscribe((appUsers: IAppUser[]) => (this.appUsersSharedCollection = appUsers));

    this.voteOptionService
      .query()
      .pipe(map((res: HttpResponse<IVoteOption[]>) => res.body ?? []))
      .pipe(
        map((voteOptions: IVoteOption[]) =>
          this.voteOptionService.addVoteOptionToCollectionIfMissing<IVoteOption>(voteOptions, this.vote?.voteOption)
        )
      )
      .subscribe((voteOptions: IVoteOption[]) => (this.voteOptionsSharedCollection = voteOptions));
  }
}
