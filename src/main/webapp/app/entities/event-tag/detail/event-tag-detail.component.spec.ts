import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { EventTagDetailComponent } from './event-tag-detail.component';

describe('EventTag Management Detail Component', () => {
  let comp: EventTagDetailComponent;
  let fixture: ComponentFixture<EventTagDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EventTagDetailComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: { data: of({ eventTag: { id: 123 } }) },
        },
      ],
    })
      .overrideTemplate(EventTagDetailComponent, '')
      .compileComponents();
    fixture = TestBed.createComponent(EventTagDetailComponent);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('Should load eventTag on init', () => {
      // WHEN
      comp.ngOnInit();

      // THEN
      expect(comp.eventTag).toEqual(expect.objectContaining({ id: 123 }));
    });
  });
});
