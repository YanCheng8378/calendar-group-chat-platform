import { TestBed } from '@angular/core/testing';

import { sampleWithRequiredData, sampleWithNewData } from '../poll.test-samples';

import { PollFormService } from './poll-form.service';

describe('Poll Form Service', () => {
  let service: PollFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PollFormService);
  });

  describe('Service methods', () => {
    describe('createPollFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createPollFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            pollId: expect.any(Object),
            title: expect.any(Object),
            description: expect.any(Object),
            startTime: expect.any(Object),
            endTime: expect.any(Object),
            user: expect.any(Object),
          })
        );
      });

      it('passing IPoll should create a new form with FormGroup', () => {
        const formGroup = service.createPollFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            pollId: expect.any(Object),
            title: expect.any(Object),
            description: expect.any(Object),
            startTime: expect.any(Object),
            endTime: expect.any(Object),
            user: expect.any(Object),
          })
        );
      });
    });

    describe('getPoll', () => {
      it('should return NewPoll for default Poll initial value', () => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const formGroup = service.createPollFormGroup(sampleWithNewData);

        const poll = service.getPoll(formGroup) as any;

        expect(poll).toMatchObject(sampleWithNewData);
      });

      it('should return NewPoll for empty Poll initial value', () => {
        const formGroup = service.createPollFormGroup();

        const poll = service.getPoll(formGroup) as any;

        expect(poll).toMatchObject({});
      });

      it('should return IPoll', () => {
        const formGroup = service.createPollFormGroup(sampleWithRequiredData);

        const poll = service.getPoll(formGroup) as any;

        expect(poll).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IPoll should not enable id FormControl', () => {
        const formGroup = service.createPollFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewPoll should disable id FormControl', () => {
        const formGroup = service.createPollFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
