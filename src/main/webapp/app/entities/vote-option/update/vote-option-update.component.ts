import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import { VoteOptionFormService, VoteOptionFormGroup } from './vote-option-form.service';
import { IVoteOption } from '../vote-option.model';
import { VoteOptionService } from '../service/vote-option.service';
import { IPoll } from 'app/entities/poll/poll.model';
import { PollService } from 'app/entities/poll/service/poll.service';

@Component({
  selector: 'jhi-vote-option-update',
  templateUrl: './vote-option-update.component.html',
})
export class VoteOptionUpdateComponent implements OnInit {
  isSaving = false;
  voteOption: IVoteOption | null = null;

  pollsSharedCollection: IPoll[] = [];

  editForm: VoteOptionFormGroup = this.voteOptionFormService.createVoteOptionFormGroup();

  constructor(
    protected voteOptionService: VoteOptionService,
    protected voteOptionFormService: VoteOptionFormService,
    protected pollService: PollService,
    protected activatedRoute: ActivatedRoute
  ) {}

  comparePoll = (o1: IPoll | null, o2: IPoll | null): boolean => this.pollService.comparePoll(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ voteOption }) => {
      this.voteOption = voteOption;
      if (voteOption) {
        this.updateForm(voteOption);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const voteOption = this.voteOptionFormService.getVoteOption(this.editForm);
    if (voteOption.id !== null) {
      this.subscribeToSaveResponse(this.voteOptionService.update(voteOption));
    } else {
      this.subscribeToSaveResponse(this.voteOptionService.create(voteOption));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IVoteOption>>): void {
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

  protected updateForm(voteOption: IVoteOption): void {
    this.voteOption = voteOption;
    this.voteOptionFormService.resetForm(this.editForm, voteOption);

    this.pollsSharedCollection = this.pollService.addPollToCollectionIfMissing<IPoll>(this.pollsSharedCollection, voteOption.poll);
  }

  protected loadRelationshipsOptions(): void {
    this.pollService
      .query()
      .pipe(map((res: HttpResponse<IPoll[]>) => res.body ?? []))
      .pipe(map((polls: IPoll[]) => this.pollService.addPollToCollectionIfMissing<IPoll>(polls, this.voteOption?.poll)))
      .subscribe((polls: IPoll[]) => (this.pollsSharedCollection = polls));
  }
}
