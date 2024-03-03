import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IEventTag, NewEventTag } from '../event-tag.model';

export type PartialUpdateEventTag = Partial<IEventTag> & Pick<IEventTag, 'id'>;

export type EntityResponseType = HttpResponse<IEventTag>;
export type EntityArrayResponseType = HttpResponse<IEventTag[]>;

@Injectable({ providedIn: 'root' })
export class EventTagService {
  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/event-tags');

  constructor(protected http: HttpClient, protected applicationConfigService: ApplicationConfigService) {}

  create(eventTag: NewEventTag): Observable<EntityResponseType> {
    return this.http.post<IEventTag>(this.resourceUrl, eventTag, { observe: 'response' });
  }

  update(eventTag: IEventTag): Observable<EntityResponseType> {
    return this.http.put<IEventTag>(`${this.resourceUrl}/${this.getEventTagIdentifier(eventTag)}`, eventTag, { observe: 'response' });
  }

  partialUpdate(eventTag: PartialUpdateEventTag): Observable<EntityResponseType> {
    return this.http.patch<IEventTag>(`${this.resourceUrl}/${this.getEventTagIdentifier(eventTag)}`, eventTag, { observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IEventTag>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IEventTag[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getEventTagIdentifier(eventTag: Pick<IEventTag, 'id'>): number {
    return eventTag.id;
  }

  compareEventTag(o1: Pick<IEventTag, 'id'> | null, o2: Pick<IEventTag, 'id'> | null): boolean {
    return o1 && o2 ? this.getEventTagIdentifier(o1) === this.getEventTagIdentifier(o2) : o1 === o2;
  }

  addEventTagToCollectionIfMissing<Type extends Pick<IEventTag, 'id'>>(
    eventTagCollection: Type[],
    ...eventTagsToCheck: (Type | null | undefined)[]
  ): Type[] {
    const eventTags: Type[] = eventTagsToCheck.filter(isPresent);
    if (eventTags.length > 0) {
      const eventTagCollectionIdentifiers = eventTagCollection.map(eventTagItem => this.getEventTagIdentifier(eventTagItem)!);
      const eventTagsToAdd = eventTags.filter(eventTagItem => {
        const eventTagIdentifier = this.getEventTagIdentifier(eventTagItem);
        if (eventTagCollectionIdentifiers.includes(eventTagIdentifier)) {
          return false;
        }
        eventTagCollectionIdentifiers.push(eventTagIdentifier);
        return true;
      });
      return [...eventTagsToAdd, ...eventTagCollection];
    }
    return eventTagCollection;
  }
}
