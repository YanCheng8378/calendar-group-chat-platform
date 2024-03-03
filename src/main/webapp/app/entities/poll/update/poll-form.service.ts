import { Injectable } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { IPoll, NewPoll } from '../poll.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IPoll for edit and NewPollFormGroupInput for create.
 */
type PollFormGroupInput = IPoll | PartialWithRequiredKeyOf<NewPoll>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IPoll | NewPoll> = Omit<T, 'startTime' | 'endTime'> & {
  startTime?: string | null;
  endTime?: string | null;
};

type PollFormRawValue = FormValueOf<IPoll>;

type NewPollFormRawValue = FormValueOf<NewPoll>;

type PollFormDefaults = Pick<NewPoll, 'id' | 'startTime' | 'endTime'>;

type PollFormGroupContent = {
  id: FormControl<PollFormRawValue['id'] | NewPoll['id']>;
  pollId: FormControl<PollFormRawValue['pollId']>;
  title: FormControl<PollFormRawValue['title']>;
  description: FormControl<PollFormRawValue['description']>;
  startTime: FormControl<PollFormRawValue['startTime']>;
  endTime: FormControl<PollFormRawValue['endTime']>;
  user: FormControl<PollFormRawValue['user']>;
};

export type PollFormGroup = FormGroup<PollFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class PollFormService {
  createPollFormGroup(poll: PollFormGroupInput = { id: null }): PollFormGroup {
    const pollRawValue = this.convertPollToPollRawValue({
      ...this.getFormDefaults(),
      ...poll,
    });
    return new FormGroup<PollFormGroupContent>({
      id: new FormControl(
        { value: pollRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        }
      ),
      pollId: new FormControl(pollRawValue.pollId),
      title: new FormControl(pollRawValue.title, {
        validators: [Validators.required],
      }),
      description: new FormControl(pollRawValue.description),
      startTime: new FormControl(pollRawValue.startTime),
      endTime: new FormControl(pollRawValue.endTime),
      user: new FormControl(pollRawValue.user),
    });
  }

  getPoll(form: PollFormGroup): IPoll | NewPoll {
    return this.convertPollRawValueToPoll(form.getRawValue() as PollFormRawValue | NewPollFormRawValue);
  }

  resetForm(form: PollFormGroup, poll: PollFormGroupInput): void {
    const pollRawValue = this.convertPollToPollRawValue({ ...this.getFormDefaults(), ...poll });
    form.reset(
      {
        ...pollRawValue,
        id: { value: pollRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */
    );
  }

  private getFormDefaults(): PollFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      startTime: currentTime,
      endTime: currentTime,
    };
  }

  private convertPollRawValueToPoll(rawPoll: PollFormRawValue | NewPollFormRawValue): IPoll | NewPoll {
    return {
      ...rawPoll,
      startTime: dayjs(rawPoll.startTime, DATE_TIME_FORMAT),
      endTime: dayjs(rawPoll.endTime, DATE_TIME_FORMAT),
    };
  }

  private convertPollToPollRawValue(
    poll: IPoll | (Partial<NewPoll> & PollFormDefaults)
  ): PollFormRawValue | PartialWithRequiredKeyOf<NewPollFormRawValue> {
    return {
      ...poll,
      startTime: poll.startTime ? poll.startTime.format(DATE_TIME_FORMAT) : undefined,
      endTime: poll.endTime ? poll.endTime.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
