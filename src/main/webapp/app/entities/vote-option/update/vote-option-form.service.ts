import { Injectable } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

import { IVoteOption, NewVoteOption } from '../vote-option.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IVoteOption for edit and NewVoteOptionFormGroupInput for create.
 */
type VoteOptionFormGroupInput = IVoteOption | PartialWithRequiredKeyOf<NewVoteOption>;

type VoteOptionFormDefaults = Pick<NewVoteOption, 'id'>;

type VoteOptionFormGroupContent = {
  id: FormControl<IVoteOption['id'] | NewVoteOption['id']>;
  optionId: FormControl<IVoteOption['optionId']>;
  optionText: FormControl<IVoteOption['optionText']>;
  poll: FormControl<IVoteOption['poll']>;
};

export type VoteOptionFormGroup = FormGroup<VoteOptionFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class VoteOptionFormService {
  createVoteOptionFormGroup(voteOption: VoteOptionFormGroupInput = { id: null }): VoteOptionFormGroup {
    const voteOptionRawValue = {
      ...this.getFormDefaults(),
      ...voteOption,
    };
    return new FormGroup<VoteOptionFormGroupContent>({
      id: new FormControl(
        { value: voteOptionRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        }
      ),
      optionId: new FormControl(voteOptionRawValue.optionId),
      optionText: new FormControl(voteOptionRawValue.optionText, {
        validators: [Validators.required],
      }),
      poll: new FormControl(voteOptionRawValue.poll),
    });
  }

  getVoteOption(form: VoteOptionFormGroup): IVoteOption | NewVoteOption {
    return form.getRawValue() as IVoteOption | NewVoteOption;
  }

  resetForm(form: VoteOptionFormGroup, voteOption: VoteOptionFormGroupInput): void {
    const voteOptionRawValue = { ...this.getFormDefaults(), ...voteOption };
    form.reset(
      {
        ...voteOptionRawValue,
        id: { value: voteOptionRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */
    );
  }

  private getFormDefaults(): VoteOptionFormDefaults {
    return {
      id: null,
    };
  }
}
