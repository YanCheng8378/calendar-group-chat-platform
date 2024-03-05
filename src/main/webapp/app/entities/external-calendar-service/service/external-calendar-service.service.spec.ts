import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { IExternalCalendarService } from '../external-calendar-service.model';
import {
  sampleWithRequiredData,
  sampleWithNewData,
  sampleWithPartialData,
  sampleWithFullData,
} from '../external-calendar-service.test-samples';

import { ExternalCalendarServiceService } from './external-calendar-service.service';

const requireRestSample: IExternalCalendarService = {
  ...sampleWithRequiredData,
};

describe('ExternalCalendarService Service', () => {
  let service: ExternalCalendarServiceService;
  let httpMock: HttpTestingController;
  let expectedResult: IExternalCalendarService | IExternalCalendarService[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    expectedResult = null;
    service = TestBed.inject(ExternalCalendarServiceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  describe('Service methods', () => {
    it('should find an element', () => {
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.find(123).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should create a ExternalCalendarService', () => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const externalCalendarService = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(externalCalendarService).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a ExternalCalendarService', () => {
      const externalCalendarService = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(externalCalendarService).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a ExternalCalendarService', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of ExternalCalendarService', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a ExternalCalendarService', () => {
      const expected = true;

      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult).toBe(expected);
    });

    describe('addExternalCalendarServiceToCollectionIfMissing', () => {
      it('should add a ExternalCalendarService to an empty array', () => {
        const externalCalendarService: IExternalCalendarService = sampleWithRequiredData;
        expectedResult = service.addExternalCalendarServiceToCollectionIfMissing([], externalCalendarService);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(externalCalendarService);
      });

      it('should not add a ExternalCalendarService to an array that contains it', () => {
        const externalCalendarService: IExternalCalendarService = sampleWithRequiredData;
        const externalCalendarServiceCollection: IExternalCalendarService[] = [
          {
            ...externalCalendarService,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addExternalCalendarServiceToCollectionIfMissing(
          externalCalendarServiceCollection,
          externalCalendarService
        );
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a ExternalCalendarService to an array that doesn't contain it", () => {
        const externalCalendarService: IExternalCalendarService = sampleWithRequiredData;
        const externalCalendarServiceCollection: IExternalCalendarService[] = [sampleWithPartialData];
        expectedResult = service.addExternalCalendarServiceToCollectionIfMissing(
          externalCalendarServiceCollection,
          externalCalendarService
        );
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(externalCalendarService);
      });

      it('should add only unique ExternalCalendarService to an array', () => {
        const externalCalendarServiceArray: IExternalCalendarService[] = [
          sampleWithRequiredData,
          sampleWithPartialData,
          sampleWithFullData,
        ];
        const externalCalendarServiceCollection: IExternalCalendarService[] = [sampleWithRequiredData];
        expectedResult = service.addExternalCalendarServiceToCollectionIfMissing(
          externalCalendarServiceCollection,
          ...externalCalendarServiceArray
        );
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const externalCalendarService: IExternalCalendarService = sampleWithRequiredData;
        const externalCalendarService2: IExternalCalendarService = sampleWithPartialData;
        expectedResult = service.addExternalCalendarServiceToCollectionIfMissing([], externalCalendarService, externalCalendarService2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(externalCalendarService);
        expect(expectedResult).toContain(externalCalendarService2);
      });

      it('should accept null and undefined values', () => {
        const externalCalendarService: IExternalCalendarService = sampleWithRequiredData;
        expectedResult = service.addExternalCalendarServiceToCollectionIfMissing([], null, externalCalendarService, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(externalCalendarService);
      });

      it('should return initial array if no ExternalCalendarService is added', () => {
        const externalCalendarServiceCollection: IExternalCalendarService[] = [sampleWithRequiredData];
        expectedResult = service.addExternalCalendarServiceToCollectionIfMissing(externalCalendarServiceCollection, undefined, null);
        expect(expectedResult).toEqual(externalCalendarServiceCollection);
      });
    });

    describe('compareExternalCalendarService', () => {
      it('Should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareExternalCalendarService(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('Should return false if one entity is null', () => {
        const entity1 = { id: 123 };
        const entity2 = null;

        const compareResult1 = service.compareExternalCalendarService(entity1, entity2);
        const compareResult2 = service.compareExternalCalendarService(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey differs', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 456 };

        const compareResult1 = service.compareExternalCalendarService(entity1, entity2);
        const compareResult2 = service.compareExternalCalendarService(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey matches', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 123 };

        const compareResult1 = service.compareExternalCalendarService(entity1, entity2);
        const compareResult2 = service.compareExternalCalendarService(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
