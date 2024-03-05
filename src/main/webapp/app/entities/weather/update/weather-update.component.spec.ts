import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, Subject, from } from 'rxjs';

import { WeatherFormService } from './weather-form.service';
import { WeatherService } from '../service/weather.service';
import { IWeather } from '../weather.model';
import { ILocation } from 'app/entities/location/location.model';
import { LocationService } from 'app/entities/location/service/location.service';

import { WeatherUpdateComponent } from './weather-update.component';

describe('Weather Management Update Component', () => {
  let comp: WeatherUpdateComponent;
  let fixture: ComponentFixture<WeatherUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let weatherFormService: WeatherFormService;
  let weatherService: WeatherService;
  let locationService: LocationService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes([])],
      declarations: [WeatherUpdateComponent],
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
      .overrideTemplate(WeatherUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(WeatherUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    weatherFormService = TestBed.inject(WeatherFormService);
    weatherService = TestBed.inject(WeatherService);
    locationService = TestBed.inject(LocationService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call Location query and add missing value', () => {
      const weather: IWeather = { id: 456 };
      const location: ILocation = { id: 65993 };
      weather.location = location;

      const locationCollection: ILocation[] = [{ id: 28600 }];
      jest.spyOn(locationService, 'query').mockReturnValue(of(new HttpResponse({ body: locationCollection })));
      const additionalLocations = [location];
      const expectedCollection: ILocation[] = [...additionalLocations, ...locationCollection];
      jest.spyOn(locationService, 'addLocationToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ weather });
      comp.ngOnInit();

      expect(locationService.query).toHaveBeenCalled();
      expect(locationService.addLocationToCollectionIfMissing).toHaveBeenCalledWith(
        locationCollection,
        ...additionalLocations.map(expect.objectContaining)
      );
      expect(comp.locationsSharedCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const weather: IWeather = { id: 456 };
      const location: ILocation = { id: 49205 };
      weather.location = location;

      activatedRoute.data = of({ weather });
      comp.ngOnInit();

      expect(comp.locationsSharedCollection).toContain(location);
      expect(comp.weather).toEqual(weather);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IWeather>>();
      const weather = { id: 123 };
      jest.spyOn(weatherFormService, 'getWeather').mockReturnValue(weather);
      jest.spyOn(weatherService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ weather });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: weather }));
      saveSubject.complete();

      // THEN
      expect(weatherFormService.getWeather).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(weatherService.update).toHaveBeenCalledWith(expect.objectContaining(weather));
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IWeather>>();
      const weather = { id: 123 };
      jest.spyOn(weatherFormService, 'getWeather').mockReturnValue({ id: null });
      jest.spyOn(weatherService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ weather: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: weather }));
      saveSubject.complete();

      // THEN
      expect(weatherFormService.getWeather).toHaveBeenCalled();
      expect(weatherService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IWeather>>();
      const weather = { id: 123 };
      jest.spyOn(weatherService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ weather });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(weatherService.update).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareLocation', () => {
      it('Should forward to locationService', () => {
        const entity = { id: 123 };
        const entity2 = { id: 456 };
        jest.spyOn(locationService, 'compareLocation');
        comp.compareLocation(entity, entity2);
        expect(locationService.compareLocation).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
