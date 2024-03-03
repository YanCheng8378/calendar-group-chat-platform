import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import dayjs from 'dayjs/esm';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IPoll, NewPoll } from '../poll.model';

export type PartialUpdatePoll = Partial<IPoll> & Pick<IPoll, 'id'>;

type RestOf<T extends IPoll | NewPoll> = Omit<T, 'startTime' | 'endTime'> & {
  startTime?: string | null;
  endTime?: string | null;
};

export type RestPoll = RestOf<IPoll>;

export type NewRestPoll = RestOf<NewPoll>;

export type PartialUpdateRestPoll = RestOf<PartialUpdatePoll>;

export type EntityResponseType = HttpResponse<IPoll>;
export type EntityArrayResponseType = HttpResponse<IPoll[]>;

@Injectable({ providedIn: 'root' })
export class PollService {
  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/polls');

  constructor(protected http: HttpClient, protected applicationConfigService: ApplicationConfigService) {}

  create(poll: NewPoll): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(poll);
    return this.http.post<RestPoll>(this.resourceUrl, copy, { observe: 'response' }).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(poll: IPoll): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(poll);
    return this.http
      .put<RestPoll>(`${this.resourceUrl}/${this.getPollIdentifier(poll)}`, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(poll: PartialUpdatePoll): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(poll);
    return this.http
      .patch<RestPoll>(`${this.resourceUrl}/${this.getPollIdentifier(poll)}`, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<RestPoll>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<RestPoll[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => this.convertResponseArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getPollIdentifier(poll: Pick<IPoll, 'id'>): number {
    return poll.id;
  }

  comparePoll(o1: Pick<IPoll, 'id'> | null, o2: Pick<IPoll, 'id'> | null): boolean {
    return o1 && o2 ? this.getPollIdentifier(o1) === this.getPollIdentifier(o2) : o1 === o2;
  }

  addPollToCollectionIfMissing<Type extends Pick<IPoll, 'id'>>(
    pollCollection: Type[],
    ...pollsToCheck: (Type | null | undefined)[]
  ): Type[] {
    const polls: Type[] = pollsToCheck.filter(isPresent);
    if (polls.length > 0) {
      const pollCollectionIdentifiers = pollCollection.map(pollItem => this.getPollIdentifier(pollItem)!);
      const pollsToAdd = polls.filter(pollItem => {
        const pollIdentifier = this.getPollIdentifier(pollItem);
        if (pollCollectionIdentifiers.includes(pollIdentifier)) {
          return false;
        }
        pollCollectionIdentifiers.push(pollIdentifier);
        return true;
      });
      return [...pollsToAdd, ...pollCollection];
    }
    return pollCollection;
  }

  protected convertDateFromClient<T extends IPoll | NewPoll | PartialUpdatePoll>(poll: T): RestOf<T> {
    return {
      ...poll,
      startTime: poll.startTime?.toJSON() ?? null,
      endTime: poll.endTime?.toJSON() ?? null,
    };
  }

  protected convertDateFromServer(restPoll: RestPoll): IPoll {
    return {
      ...restPoll,
      startTime: restPoll.startTime ? dayjs(restPoll.startTime) : undefined,
      endTime: restPoll.endTime ? dayjs(restPoll.endTime) : undefined,
    };
  }

  protected convertResponseFromServer(res: HttpResponse<RestPoll>): HttpResponse<IPoll> {
    return res.clone({
      body: res.body ? this.convertDateFromServer(res.body) : null,
    });
  }

  protected convertResponseArrayFromServer(res: HttpResponse<RestPoll[]>): HttpResponse<IPoll[]> {
    return res.clone({
      body: res.body ? res.body.map(item => this.convertDateFromServer(item)) : null,
    });
  }
}
