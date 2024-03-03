import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

import { EventTagService } from '../service/event-tag.service';

import { EventTagComponent } from './event-tag.component';

describe('EventTag Management Component', () => {
  let comp: EventTagComponent;
  let fixture: ComponentFixture<EventTagComponent>;
  let service: EventTagService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule.withRoutes([{ path: 'event-tag', component: EventTagComponent }]), HttpClientTestingModule],
      declarations: [EventTagComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            data: of({
              defaultSort: 'id,asc',
            }),
            queryParamMap: of(
              jest.requireActual('@angular/router').convertToParamMap({
                page: '1',
                size: '1',
                sort: 'id,desc',
              })
            ),
            snapshot: { queryParams: {} },
          },
        },
      ],
    })
      .overrideTemplate(EventTagComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(EventTagComponent);
    comp = fixture.componentInstance;
    service = TestBed.inject(EventTagService);

    const headers = new HttpHeaders();
    jest.spyOn(service, 'query').mockReturnValue(
      of(
        new HttpResponse({
          body: [{ id: 123 }],
          headers,
        })
      )
    );
  });

  it('Should call load all on init', () => {
    // WHEN
    comp.ngOnInit();

    // THEN
    expect(service.query).toHaveBeenCalled();
    expect(comp.eventTags?.[0]).toEqual(expect.objectContaining({ id: 123 }));
  });

  describe('trackId', () => {
    it('Should forward to eventTagService', () => {
      const entity = { id: 123 };
      jest.spyOn(service, 'getEventTagIdentifier');
      const id = comp.trackId(0, entity);
      expect(service.getEventTagIdentifier).toHaveBeenCalledWith(entity);
      expect(id).toBe(entity.id);
    });
  });
});
