import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

import { ExternalCalendarServiceService } from '../service/external-calendar-service.service';

import { ExternalCalendarServiceComponent } from './external-calendar-service.component';

describe('ExternalCalendarService Management Component', () => {
  let comp: ExternalCalendarServiceComponent;
  let fixture: ComponentFixture<ExternalCalendarServiceComponent>;
  let service: ExternalCalendarServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        RouterTestingModule.withRoutes([{ path: 'external-calendar-service', component: ExternalCalendarServiceComponent }]),
        HttpClientTestingModule,
      ],
      declarations: [ExternalCalendarServiceComponent],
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
      .overrideTemplate(ExternalCalendarServiceComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(ExternalCalendarServiceComponent);
    comp = fixture.componentInstance;
    service = TestBed.inject(ExternalCalendarServiceService);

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
    expect(comp.externalCalendarServices?.[0]).toEqual(expect.objectContaining({ id: 123 }));
  });

  describe('trackId', () => {
    it('Should forward to externalCalendarServiceService', () => {
      const entity = { id: 123 };
      jest.spyOn(service, 'getExternalCalendarServiceIdentifier');
      const id = comp.trackId(0, entity);
      expect(service.getExternalCalendarServiceIdentifier).toHaveBeenCalledWith(entity);
      expect(id).toBe(entity.id);
    });
  });
});
