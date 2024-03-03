import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { PollDetailComponent } from './poll-detail.component';

describe('Poll Management Detail Component', () => {
  let comp: PollDetailComponent;
  let fixture: ComponentFixture<PollDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PollDetailComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: { data: of({ poll: { id: 123 } }) },
        },
      ],
    })
      .overrideTemplate(PollDetailComponent, '')
      .compileComponents();
    fixture = TestBed.createComponent(PollDetailComponent);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('Should load poll on init', () => {
      // WHEN
      comp.ngOnInit();

      // THEN
      expect(comp.poll).toEqual(expect.objectContaining({ id: 123 }));
    });
  });
});
