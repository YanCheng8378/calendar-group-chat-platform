import { Injectable } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

import { IAppUser, NewAppUser } from '../app-user.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IAppUser for edit and NewAppUserFormGroupInput for create.
 */
type AppUserFormGroupInput = IAppUser | PartialWithRequiredKeyOf<NewAppUser>;

type AppUserFormDefaults = Pick<NewAppUser, 'id' | 'friends' | 'userGroups' | 'friendOfs' | 'events'>;

type AppUserFormGroupContent = {
  id: FormControl<IAppUser['id'] | NewAppUser['id']>;
  name: FormControl<IAppUser['name']>;
  password: FormControl<IAppUser['password']>;
  icon: FormControl<IAppUser['icon']>;
  iconContentType: FormControl<IAppUser['iconContentType']>;
  transportType: FormControl<IAppUser['transportType']>;
  calendar: FormControl<IAppUser['calendar']>;
  externalCalendarService: FormControl<IAppUser['externalCalendarService']>;
  location: FormControl<IAppUser['location']>;
  friends: FormControl<IAppUser['friends']>;
  userGroups: FormControl<IAppUser['userGroups']>;
  friendOfs: FormControl<IAppUser['friendOfs']>;
  events: FormControl<IAppUser['events']>;
};

export type AppUserFormGroup = FormGroup<AppUserFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class AppUserFormService {
  createAppUserFormGroup(appUser: AppUserFormGroupInput = { id: null }): AppUserFormGroup {
    const appUserRawValue = {
      ...this.getFormDefaults(),
      ...appUser,
    };
    return new FormGroup<AppUserFormGroupContent>({
      id: new FormControl(
        { value: appUserRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        }
      ),
      name: new FormControl(appUserRawValue.name),
      password: new FormControl(appUserRawValue.password),
      icon: new FormControl(appUserRawValue.icon),
      iconContentType: new FormControl(appUserRawValue.iconContentType),
      transportType: new FormControl(appUserRawValue.transportType),
      calendar: new FormControl(appUserRawValue.calendar),
      externalCalendarService: new FormControl(appUserRawValue.externalCalendarService),
      location: new FormControl(appUserRawValue.location),
      friends: new FormControl(appUserRawValue.friends ?? []),
      userGroups: new FormControl(appUserRawValue.userGroups ?? []),
      friendOfs: new FormControl(appUserRawValue.friendOfs ?? []),
      events: new FormControl(appUserRawValue.events ?? []),
    });
  }

  getAppUser(form: AppUserFormGroup): IAppUser | NewAppUser {
    return form.getRawValue() as IAppUser | NewAppUser;
  }

  resetForm(form: AppUserFormGroup, appUser: AppUserFormGroupInput): void {
    const appUserRawValue = { ...this.getFormDefaults(), ...appUser };
    form.reset(
      {
        ...appUserRawValue,
        id: { value: appUserRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */
    );
  }

  private getFormDefaults(): AppUserFormDefaults {
    return {
      id: null,
      friends: [],
      userGroups: [],
      friendOfs: [],
      events: [],
    };
  }
}
