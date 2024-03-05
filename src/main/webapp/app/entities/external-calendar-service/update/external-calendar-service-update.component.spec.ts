import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, Subject, from } from 'rxjs';

import { ExternalCalendarServiceFormService } from './external-calendar-service-form.service';
import { ExternalCalendarServiceService } from '../service/external-calendar-service.service';
import { IExternalCalendarService } from '../external-calendar-service.model';

import { ExternalCalendarServiceUpdateComponent } from './external-calendar-service-update.component';

describe('ExternalCalendarService Management Update Component', () => {
  let comp: ExternalCalendarServiceUpdateComponent;
  let fixture: ComponentFixture<ExternalCalendarServiceUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let externalCalendarServiceFormService: ExternalCalendarServiceFormService;
  let externalCalendarServiceService: ExternalCalendarServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes([])],
      declarations: [ExternalCalendarServiceUpdateComponent],
      providers: [
        FormBuilder,
        {
          provide: ActivatedRoute,
          useValue: {
            params: from([{}]),
          },
        },
      ],
    })
      .overrideTemplate(ExternalCalendarServiceUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(ExternalCalendarServiceUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    externalCalendarServiceFormService = TestBed.inject(ExternalCalendarServiceFormService);
    externalCalendarServiceService = TestBed.inject(ExternalCalendarServiceService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should update editForm', () => {
      const externalCalendarService: IExternalCalendarService = { id: 456 };

      activatedRoute.data = of({ externalCalendarService });
      comp.ngOnInit();

      expect(comp.externalCalendarService).toEqual(externalCalendarService);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IExternalCalendarService>>();
      const externalCalendarService = { id: 123 };
      jest.spyOn(externalCalendarServiceFormService, 'getExternalCalendarService').mockReturnValue(externalCalendarService);
      jest.spyOn(externalCalendarServiceService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ externalCalendarService });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: externalCalendarService }));
      saveSubject.complete();

      // THEN
      expect(externalCalendarServiceFormService.getExternalCalendarService).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(externalCalendarServiceService.update).toHaveBeenCalledWith(expect.objectContaining(externalCalendarService));
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IExternalCalendarService>>();
      const externalCalendarService = { id: 123 };
      jest.spyOn(externalCalendarServiceFormService, 'getExternalCalendarService').mockReturnValue({ id: null });
      jest.spyOn(externalCalendarServiceService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ externalCalendarService: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: externalCalendarService }));
      saveSubject.complete();

      // THEN
      expect(externalCalendarServiceFormService.getExternalCalendarService).toHaveBeenCalled();
      expect(externalCalendarServiceService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IExternalCalendarService>>();
      const externalCalendarService = { id: 123 };
      jest.spyOn(externalCalendarServiceService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ externalCalendarService });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(externalCalendarServiceService.update).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
