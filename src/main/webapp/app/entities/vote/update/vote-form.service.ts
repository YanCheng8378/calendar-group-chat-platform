import { Injectable } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { IVote, NewVote } from '../vote.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IVote for edit and NewVoteFormGroupInput for create.
 */
type VoteFormGroupInput = IVote | PartialWithRequiredKeyOf<NewVote>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IVote | NewVote> = Omit<T, 'votedAt'> & {
  votedAt?: string | null;
};

type VoteFormRawValue = FormValueOf<IVote>;

type NewVoteFormRawValue = FormValueOf<NewVote>;

type VoteFormDefaults = Pick<NewVote, 'id' | 'votedAt'>;

type VoteFormGroupContent = {
  id: FormControl<VoteFormRawValue['id'] | NewVote['id']>;
  voteId: FormControl<VoteFormRawValue['voteId']>;
  votedAt: FormControl<VoteFormRawValue['votedAt']>;
  user: FormControl<VoteFormRawValue['user']>;
  voteOption: FormControl<VoteFormRawValue['voteOption']>;
};

export type VoteFormGroup = FormGroup<VoteFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class VoteFormService {
  createVoteFormGroup(vote: VoteFormGroupInput = { id: null }): VoteFormGroup {
    const voteRawValue = this.convertVoteToVoteRawValue({
      ...this.getFormDefaults(),
      ...vote,
    });
    return new FormGroup<VoteFormGroupContent>({
      id: new FormControl(
        { value: voteRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        }
      ),
      voteId: new FormControl(voteRawValue.voteId),
      votedAt: new FormControl(voteRawValue.votedAt),
      user: new FormControl(voteRawValue.user),
      voteOption: new FormControl(voteRawValue.voteOption),
    });
  }

  getVote(form: VoteFormGroup): IVote | NewVote {
    return this.convertVoteRawValueToVote(form.getRawValue() as VoteFormRawValue | NewVoteFormRawValue);
  }

  resetForm(form: VoteFormGroup, vote: VoteFormGroupInput): void {
    const voteRawValue = this.convertVoteToVoteRawValue({ ...this.getFormDefaults(), ...vote });
    form.reset(
      {
        ...voteRawValue,
        id: { value: voteRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */
    );
  }

  private getFormDefaults(): VoteFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      votedAt: currentTime,
    };
  }

  private convertVoteRawValueToVote(rawVote: VoteFormRawValue | NewVoteFormRawValue): IVote | NewVote {
    return {
      ...rawVote,
      votedAt: dayjs(rawVote.votedAt, DATE_TIME_FORMAT),
    };
  }

  private convertVoteToVoteRawValue(
    vote: IVote | (Partial<NewVote> & VoteFormDefaults)
  ): VoteFormRawValue | PartialWithRequiredKeyOf<NewVoteFormRawValue> {
    return {
      ...vote,
      votedAt: vote.votedAt ? vote.votedAt.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
