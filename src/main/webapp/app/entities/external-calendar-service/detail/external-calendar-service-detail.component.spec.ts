import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { ExternalCalendarServiceDetailComponent } from './external-calendar-service-detail.component';

describe('ExternalCalendarService Management Detail Component', () => {
  let comp: ExternalCalendarServiceDetailComponent;
  let fixture: ComponentFixture<ExternalCalendarServiceDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ExternalCalendarServiceDetailComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: { data: of({ externalCalendarService: { id: 123 } }) },
        },
      ],
    })
      .overrideTemplate(ExternalCalendarServiceDetailComponent, '')
      .compileComponents();
    fixture = TestBed.createComponent(ExternalCalendarServiceDetailComponent);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('Should load externalCalendarService on init', () => {
      // WHEN
      comp.ngOnInit();

      // THEN
      expect(comp.externalCalendarService).toEqual(expect.objectContaining({ id: 123 }));
    });
  });
});
