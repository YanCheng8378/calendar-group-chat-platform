import { Injectable } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

import { IEventTag, NewEventTag } from '../event-tag.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IEventTag for edit and NewEventTagFormGroupInput for create.
 */
type EventTagFormGroupInput = IEventTag | PartialWithRequiredKeyOf<NewEventTag>;

type EventTagFormDefaults = Pick<NewEventTag, 'id'>;

type EventTagFormGroupContent = {
  id: FormControl<IEventTag['id'] | NewEventTag['id']>;
  name: FormControl<IEventTag['name']>;
  colour: FormControl<IEventTag['colour']>;
  calendar: FormControl<IEventTag['calendar']>;
};

export type EventTagFormGroup = FormGroup<EventTagFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class EventTagFormService {
  createEventTagFormGroup(eventTag: EventTagFormGroupInput = { id: null }): EventTagFormGroup {
    const eventTagRawValue = {
      ...this.getFormDefaults(),
      ...eventTag,
    };
    return new FormGroup<EventTagFormGroupContent>({
      id: new FormControl(
        { value: eventTagRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        }
      ),
      name: new FormControl(eventTagRawValue.name),
      colour: new FormControl(eventTagRawValue.colour),
      calendar: new FormControl(eventTagRawValue.calendar),
    });
  }

  getEventTag(form: EventTagFormGroup): IEventTag | NewEventTag {
    return form.getRawValue() as IEventTag | NewEventTag;
  }

  resetForm(form: EventTagFormGroup, eventTag: EventTagFormGroupInput): void {
    const eventTagRawValue = { ...this.getFormDefaults(), ...eventTag };
    form.reset(
      {
        ...eventTagRawValue,
        id: { value: eventTagRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */
    );
  }

  private getFormDefaults(): EventTagFormDefaults {
    return {
      id: null,
    };
  }
}
