import { TestBed } from '@angular/core/testing';

import { sampleWithRequiredData, sampleWithNewData } from '../external-calendar-service.test-samples';

import { ExternalCalendarServiceFormService } from './external-calendar-service-form.service';

describe('ExternalCalendarService Form Service', () => {
  let service: ExternalCalendarServiceFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExternalCalendarServiceFormService);
  });

  describe('Service methods', () => {
    describe('createExternalCalendarServiceFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createExternalCalendarServiceFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            serviceType: expect.any(Object),
            clientId: expect.any(Object),
            clientSecret: expect.any(Object),
            refreshToken: expect.any(Object),
            accessToken: expect.any(Object),
          })
        );
      });

      it('passing IExternalCalendarService should create a new form with FormGroup', () => {
        const formGroup = service.createExternalCalendarServiceFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            serviceType: expect.any(Object),
            clientId: expect.any(Object),
            clientSecret: expect.any(Object),
            refreshToken: expect.any(Object),
            accessToken: expect.any(Object),
          })
        );
      });
    });

    describe('getExternalCalendarService', () => {
      it('should return NewExternalCalendarService for default ExternalCalendarService initial value', () => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const formGroup = service.createExternalCalendarServiceFormGroup(sampleWithNewData);

        const externalCalendarService = service.getExternalCalendarService(formGroup) as any;

        expect(externalCalendarService).toMatchObject(sampleWithNewData);
      });

      it('should return NewExternalCalendarService for empty ExternalCalendarService initial value', () => {
        const formGroup = service.createExternalCalendarServiceFormGroup();

        const externalCalendarService = service.getExternalCalendarService(formGroup) as any;

        expect(externalCalendarService).toMatchObject({});
      });

      it('should return IExternalCalendarService', () => {
        const formGroup = service.createExternalCalendarServiceFormGroup(sampleWithRequiredData);

        const externalCalendarService = service.getExternalCalendarService(formGroup) as any;

        expect(externalCalendarService).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IExternalCalendarService should not enable id FormControl', () => {
        const formGroup = service.createExternalCalendarServiceFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewExternalCalendarService should disable id FormControl', () => {
        const formGroup = service.createExternalCalendarServiceFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
