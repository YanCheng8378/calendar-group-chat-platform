import { Injectable } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

import { IExternalCalendarService, NewExternalCalendarService } from '../external-calendar-service.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IExternalCalendarService for edit and NewExternalCalendarServiceFormGroupInput for create.
 */
type ExternalCalendarServiceFormGroupInput = IExternalCalendarService | PartialWithRequiredKeyOf<NewExternalCalendarService>;

type ExternalCalendarServiceFormDefaults = Pick<NewExternalCalendarService, 'id'>;

type ExternalCalendarServiceFormGroupContent = {
  id: FormControl<IExternalCalendarService['id'] | NewExternalCalendarService['id']>;
  serviceType: FormControl<IExternalCalendarService['serviceType']>;
  clientId: FormControl<IExternalCalendarService['clientId']>;
  clientSecret: FormControl<IExternalCalendarService['clientSecret']>;
  refreshToken: FormControl<IExternalCalendarService['refreshToken']>;
  accessToken: FormControl<IExternalCalendarService['accessToken']>;
};

export type ExternalCalendarServiceFormGroup = FormGroup<ExternalCalendarServiceFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class ExternalCalendarServiceFormService {
  createExternalCalendarServiceFormGroup(
    externalCalendarService: ExternalCalendarServiceFormGroupInput = { id: null }
  ): ExternalCalendarServiceFormGroup {
    const externalCalendarServiceRawValue = {
      ...this.getFormDefaults(),
      ...externalCalendarService,
    };
    return new FormGroup<ExternalCalendarServiceFormGroupContent>({
      id: new FormControl(
        { value: externalCalendarServiceRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        }
      ),
      serviceType: new FormControl(externalCalendarServiceRawValue.serviceType),
      clientId: new FormControl(externalCalendarServiceRawValue.clientId),
      clientSecret: new FormControl(externalCalendarServiceRawValue.clientSecret),
      refreshToken: new FormControl(externalCalendarServiceRawValue.refreshToken),
      accessToken: new FormControl(externalCalendarServiceRawValue.accessToken),
    });
  }

  getExternalCalendarService(form: ExternalCalendarServiceFormGroup): IExternalCalendarService | NewExternalCalendarService {
    return form.getRawValue() as IExternalCalendarService | NewExternalCalendarService;
  }

  resetForm(form: ExternalCalendarServiceFormGroup, externalCalendarService: ExternalCalendarServiceFormGroupInput): void {
    const externalCalendarServiceRawValue = { ...this.getFormDefaults(), ...externalCalendarService };
    form.reset(
      {
        ...externalCalendarServiceRawValue,
        id: { value: externalCalendarServiceRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */
    );
  }

  private getFormDefaults(): ExternalCalendarServiceFormDefaults {
    return {
      id: null,
    };
  }
}
