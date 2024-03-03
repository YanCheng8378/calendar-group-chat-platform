import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { IPoll } from '../poll.model';
import { sampleWithRequiredData, sampleWithNewData, sampleWithPartialData, sampleWithFullData } from '../poll.test-samples';

import { PollService, RestPoll } from './poll.service';

const requireRestSample: RestPoll = {
  ...sampleWithRequiredData,
  startTime: sampleWithRequiredData.startTime?.toJSON(),
  endTime: sampleWithRequiredData.endTime?.toJSON(),
};

describe('Poll Service', () => {
  let service: PollService;
  let httpMock: HttpTestingController;
  let expectedResult: IPoll | IPoll[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    expectedResult = null;
    service = TestBed.inject(PollService);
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

    it('should create a Poll', () => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const poll = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(poll).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a Poll', () => {
      const poll = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(poll).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a Poll', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Poll', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a Poll', () => {
      const expected = true;

      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult).toBe(expected);
    });

    describe('addPollToCollectionIfMissing', () => {
      it('should add a Poll to an empty array', () => {
        const poll: IPoll = sampleWithRequiredData;
        expectedResult = service.addPollToCollectionIfMissing([], poll);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(poll);
      });

      it('should not add a Poll to an array that contains it', () => {
        const poll: IPoll = sampleWithRequiredData;
        const pollCollection: IPoll[] = [
          {
            ...poll,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addPollToCollectionIfMissing(pollCollection, poll);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a Poll to an array that doesn't contain it", () => {
        const poll: IPoll = sampleWithRequiredData;
        const pollCollection: IPoll[] = [sampleWithPartialData];
        expectedResult = service.addPollToCollectionIfMissing(pollCollection, poll);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(poll);
      });

      it('should add only unique Poll to an array', () => {
        const pollArray: IPoll[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const pollCollection: IPoll[] = [sampleWithRequiredData];
        expectedResult = service.addPollToCollectionIfMissing(pollCollection, ...pollArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const poll: IPoll = sampleWithRequiredData;
        const poll2: IPoll = sampleWithPartialData;
        expectedResult = service.addPollToCollectionIfMissing([], poll, poll2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(poll);
        expect(expectedResult).toContain(poll2);
      });

      it('should accept null and undefined values', () => {
        const poll: IPoll = sampleWithRequiredData;
        expectedResult = service.addPollToCollectionIfMissing([], null, poll, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(poll);
      });

      it('should return initial array if no Poll is added', () => {
        const pollCollection: IPoll[] = [sampleWithRequiredData];
        expectedResult = service.addPollToCollectionIfMissing(pollCollection, undefined, null);
        expect(expectedResult).toEqual(pollCollection);
      });
    });

    describe('comparePoll', () => {
      it('Should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.comparePoll(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('Should return false if one entity is null', () => {
        const entity1 = { id: 123 };
        const entity2 = null;

        const compareResult1 = service.comparePoll(entity1, entity2);
        const compareResult2 = service.comparePoll(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey differs', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 456 };

        const compareResult1 = service.comparePoll(entity1, entity2);
        const compareResult2 = service.comparePoll(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey matches', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 123 };

        const compareResult1 = service.comparePoll(entity1, entity2);
        const compareResult2 = service.comparePoll(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
