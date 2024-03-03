import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, Subject, from } from 'rxjs';

import { EventTagFormService } from './event-tag-form.service';
import { EventTagService } from '../service/event-tag.service';
import { IEventTag } from '../event-tag.model';
import { ICalendar } from 'app/entities/calendar/calendar.model';
import { CalendarService } from 'app/entities/calendar/service/calendar.service';

import { EventTagUpdateComponent } from './event-tag-update.component';

describe('EventTag Management Update Component', () => {
  let comp: EventTagUpdateComponent;
  let fixture: ComponentFixture<EventTagUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let eventTagFormService: EventTagFormService;
  let eventTagService: EventTagService;
  let calendarService: CalendarService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes([])],
      declarations: [EventTagUpdateComponent],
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
      .overrideTemplate(EventTagUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(EventTagUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    eventTagFormService = TestBed.inject(EventTagFormService);
    eventTagService = TestBed.inject(EventTagService);
    calendarService = TestBed.inject(CalendarService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call Calendar query and add missing value', () => {
      const eventTag: IEventTag = { id: 456 };
      const calendar: ICalendar = { id: 38887 };
      eventTag.calendar = calendar;

      const calendarCollection: ICalendar[] = [{ id: 76094 }];
      jest.spyOn(calendarService, 'query').mockReturnValue(of(new HttpResponse({ body: calendarCollection })));
      const additionalCalendars = [calendar];
      const expectedCollection: ICalendar[] = [...additionalCalendars, ...calendarCollection];
      jest.spyOn(calendarService, 'addCalendarToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ eventTag });
      comp.ngOnInit();

      expect(calendarService.query).toHaveBeenCalled();
      expect(calendarService.addCalendarToCollectionIfMissing).toHaveBeenCalledWith(
        calendarCollection,
        ...additionalCalendars.map(expect.objectContaining)
      );
      expect(comp.calendarsSharedCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const eventTag: IEventTag = { id: 456 };
      const calendar: ICalendar = { id: 53118 };
      eventTag.calendar = calendar;

      activatedRoute.data = of({ eventTag });
      comp.ngOnInit();

      expect(comp.calendarsSharedCollection).toContain(calendar);
      expect(comp.eventTag).toEqual(eventTag);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IEventTag>>();
      const eventTag = { id: 123 };
      jest.spyOn(eventTagFormService, 'getEventTag').mockReturnValue(eventTag);
      jest.spyOn(eventTagService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ eventTag });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: eventTag }));
      saveSubject.complete();

      // THEN
      expect(eventTagFormService.getEventTag).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(eventTagService.update).toHaveBeenCalledWith(expect.objectContaining(eventTag));
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IEventTag>>();
      const eventTag = { id: 123 };
      jest.spyOn(eventTagFormService, 'getEventTag').mockReturnValue({ id: null });
      jest.spyOn(eventTagService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ eventTag: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: eventTag }));
      saveSubject.complete();

      // THEN
      expect(eventTagFormService.getEventTag).toHaveBeenCalled();
      expect(eventTagService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IEventTag>>();
      const eventTag = { id: 123 };
      jest.spyOn(eventTagService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ eventTag });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(eventTagService.update).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareCalendar', () => {
      it('Should forward to calendarService', () => {
        const entity = { id: 123 };
        const entity2 = { id: 456 };
        jest.spyOn(calendarService, 'compareCalendar');
        comp.compareCalendar(entity, entity2);
        expect(calendarService.compareCalendar).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
