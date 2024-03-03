import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { IEventTag } from '../event-tag.model';
import { sampleWithRequiredData, sampleWithNewData, sampleWithPartialData, sampleWithFullData } from '../event-tag.test-samples';

import { EventTagService } from './event-tag.service';

const requireRestSample: IEventTag = {
  ...sampleWithRequiredData,
};

describe('EventTag Service', () => {
  let service: EventTagService;
  let httpMock: HttpTestingController;
  let expectedResult: IEventTag | IEventTag[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    expectedResult = null;
    service = TestBed.inject(EventTagService);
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

    it('should create a EventTag', () => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const eventTag = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(eventTag).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a EventTag', () => {
      const eventTag = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(eventTag).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a EventTag', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of EventTag', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a EventTag', () => {
      const expected = true;

      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult).toBe(expected);
    });

    describe('addEventTagToCollectionIfMissing', () => {
      it('should add a EventTag to an empty array', () => {
        const eventTag: IEventTag = sampleWithRequiredData;
        expectedResult = service.addEventTagToCollectionIfMissing([], eventTag);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(eventTag);
      });

      it('should not add a EventTag to an array that contains it', () => {
        const eventTag: IEventTag = sampleWithRequiredData;
        const eventTagCollection: IEventTag[] = [
          {
            ...eventTag,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addEventTagToCollectionIfMissing(eventTagCollection, eventTag);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a EventTag to an array that doesn't contain it", () => {
        const eventTag: IEventTag = sampleWithRequiredData;
        const eventTagCollection: IEventTag[] = [sampleWithPartialData];
        expectedResult = service.addEventTagToCollectionIfMissing(eventTagCollection, eventTag);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(eventTag);
      });

      it('should add only unique EventTag to an array', () => {
        const eventTagArray: IEventTag[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const eventTagCollection: IEventTag[] = [sampleWithRequiredData];
        expectedResult = service.addEventTagToCollectionIfMissing(eventTagCollection, ...eventTagArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const eventTag: IEventTag = sampleWithRequiredData;
        const eventTag2: IEventTag = sampleWithPartialData;
        expectedResult = service.addEventTagToCollectionIfMissing([], eventTag, eventTag2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(eventTag);
        expect(expectedResult).toContain(eventTag2);
      });

      it('should accept null and undefined values', () => {
        const eventTag: IEventTag = sampleWithRequiredData;
        expectedResult = service.addEventTagToCollectionIfMissing([], null, eventTag, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(eventTag);
      });

      it('should return initial array if no EventTag is added', () => {
        const eventTagCollection: IEventTag[] = [sampleWithRequiredData];
        expectedResult = service.addEventTagToCollectionIfMissing(eventTagCollection, undefined, null);
        expect(expectedResult).toEqual(eventTagCollection);
      });
    });

    describe('compareEventTag', () => {
      it('Should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareEventTag(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('Should return false if one entity is null', () => {
        const entity1 = { id: 123 };
        const entity2 = null;

        const compareResult1 = service.compareEventTag(entity1, entity2);
        const compareResult2 = service.compareEventTag(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey differs', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 456 };

        const compareResult1 = service.compareEventTag(entity1, entity2);
        const compareResult2 = service.compareEventTag(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey matches', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 123 };

        const compareResult1 = service.compareEventTag(entity1, entity2);
        const compareResult2 = service.compareEventTag(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
