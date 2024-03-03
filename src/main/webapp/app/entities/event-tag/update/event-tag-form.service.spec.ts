import { TestBed } from '@angular/core/testing';

import { sampleWithRequiredData, sampleWithNewData } from '../event-tag.test-samples';

import { EventTagFormService } from './event-tag-form.service';

describe('EventTag Form Service', () => {
  let service: EventTagFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventTagFormService);
  });

  describe('Service methods', () => {
    describe('createEventTagFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createEventTagFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            name: expect.any(Object),
            colour: expect.any(Object),
            calendar: expect.any(Object),
          })
        );
      });

      it('passing IEventTag should create a new form with FormGroup', () => {
        const formGroup = service.createEventTagFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            name: expect.any(Object),
            colour: expect.any(Object),
            calendar: expect.any(Object),
          })
        );
      });
    });

    describe('getEventTag', () => {
      it('should return NewEventTag for default EventTag initial value', () => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const formGroup = service.createEventTagFormGroup(sampleWithNewData);

        const eventTag = service.getEventTag(formGroup) as any;

        expect(eventTag).toMatchObject(sampleWithNewData);
      });

      it('should return NewEventTag for empty EventTag initial value', () => {
        const formGroup = service.createEventTagFormGroup();

        const eventTag = service.getEventTag(formGroup) as any;

        expect(eventTag).toMatchObject({});
      });

      it('should return IEventTag', () => {
        const formGroup = service.createEventTagFormGroup(sampleWithRequiredData);

        const eventTag = service.getEventTag(formGroup) as any;

        expect(eventTag).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IEventTag should not enable id FormControl', () => {
        const formGroup = service.createEventTagFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewEventTag should disable id FormControl', () => {
        const formGroup = service.createEventTagFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
