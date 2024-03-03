import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import { PollFormService, PollFormGroup } from './poll-form.service';
import { IPoll } from '../poll.model';
import { PollService } from '../service/poll.service';
import { IAppUser } from 'app/entities/app-user/app-user.model';
import { AppUserService } from 'app/entities/app-user/service/app-user.service';

@Component({
  selector: 'jhi-poll-update',
  templateUrl: './poll-update.component.html',
})
export class PollUpdateComponent implements OnInit {
  isSaving = false;
  poll: IPoll | null = null;

  appUsersSharedCollection: IAppUser[] = [];

  editForm: PollFormGroup = this.pollFormService.createPollFormGroup();

  constructor(
    protected pollService: PollService,
    protected pollFormService: PollFormService,
    protected appUserService: AppUserService,
    protected activatedRoute: ActivatedRoute
  ) {}

  compareAppUser = (o1: IAppUser | null, o2: IAppUser | null): boolean => this.appUserService.compareAppUser(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ poll }) => {
      this.poll = poll;
      if (poll) {
        this.updateForm(poll);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const poll = this.pollFormService.getPoll(this.editForm);
    if (poll.id !== null) {
      this.subscribeToSaveResponse(this.pollService.update(poll));
    } else {
      this.subscribeToSaveResponse(this.pollService.create(poll));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IPoll>>): void {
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

  protected updateForm(poll: IPoll): void {
    this.poll = poll;
    this.pollFormService.resetForm(this.editForm, poll);

    this.appUsersSharedCollection = this.appUserService.addAppUserToCollectionIfMissing<IAppUser>(this.appUsersSharedCollection, poll.user);
  }

  protected loadRelationshipsOptions(): void {
    this.appUserService
      .query()
      .pipe(map((res: HttpResponse<IAppUser[]>) => res.body ?? []))
      .pipe(map((appUsers: IAppUser[]) => this.appUserService.addAppUserToCollectionIfMissing<IAppUser>(appUsers, this.poll?.user)))
      .subscribe((appUsers: IAppUser[]) => (this.appUsersSharedCollection = appUsers));
  }
}
