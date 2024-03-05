import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IExternalCalendarService, NewExternalCalendarService } from '../external-calendar-service.model';

export type PartialUpdateExternalCalendarService = Partial<IExternalCalendarService> & Pick<IExternalCalendarService, 'id'>;

export type EntityResponseType = HttpResponse<IExternalCalendarService>;
export type EntityArrayResponseType = HttpResponse<IExternalCalendarService[]>;

@Injectable({ providedIn: 'root' })
export class ExternalCalendarServiceService {
  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/external-calendar-services');

  constructor(protected http: HttpClient, protected applicationConfigService: ApplicationConfigService) {}

  create(externalCalendarService: NewExternalCalendarService): Observable<EntityResponseType> {
    return this.http.post<IExternalCalendarService>(this.resourceUrl, externalCalendarService, { observe: 'response' });
  }

  update(externalCalendarService: IExternalCalendarService): Observable<EntityResponseType> {
    return this.http.put<IExternalCalendarService>(
      `${this.resourceUrl}/${this.getExternalCalendarServiceIdentifier(externalCalendarService)}`,
      externalCalendarService,
      { observe: 'response' }
    );
  }

  partialUpdate(externalCalendarService: PartialUpdateExternalCalendarService): Observable<EntityResponseType> {
    return this.http.patch<IExternalCalendarService>(
      `${this.resourceUrl}/${this.getExternalCalendarServiceIdentifier(externalCalendarService)}`,
      externalCalendarService,
      { observe: 'response' }
    );
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IExternalCalendarService>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IExternalCalendarService[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getExternalCalendarServiceIdentifier(externalCalendarService: Pick<IExternalCalendarService, 'id'>): number {
    return externalCalendarService.id;
  }

  compareExternalCalendarService(
    o1: Pick<IExternalCalendarService, 'id'> | null,
    o2: Pick<IExternalCalendarService, 'id'> | null
  ): boolean {
    return o1 && o2 ? this.getExternalCalendarServiceIdentifier(o1) === this.getExternalCalendarServiceIdentifier(o2) : o1 === o2;
  }

  addExternalCalendarServiceToCollectionIfMissing<Type extends Pick<IExternalCalendarService, 'id'>>(
    externalCalendarServiceCollection: Type[],
    ...externalCalendarServicesToCheck: (Type | null | undefined)[]
  ): Type[] {
    const externalCalendarServices: Type[] = externalCalendarServicesToCheck.filter(isPresent);
    if (externalCalendarServices.length > 0) {
      const externalCalendarServiceCollectionIdentifiers = externalCalendarServiceCollection.map(
        externalCalendarServiceItem => this.getExternalCalendarServiceIdentifier(externalCalendarServiceItem)!
      );
      const externalCalendarServicesToAdd = externalCalendarServices.filter(externalCalendarServiceItem => {
        const externalCalendarServiceIdentifier = this.getExternalCalendarServiceIdentifier(externalCalendarServiceItem);
        if (externalCalendarServiceCollectionIdentifiers.includes(externalCalendarServiceIdentifier)) {
          return false;
        }
        externalCalendarServiceCollectionIdentifiers.push(externalCalendarServiceIdentifier);
        return true;
      });
      return [...externalCalendarServicesToAdd, ...externalCalendarServiceCollection];
    }
    return externalCalendarServiceCollection;
  }
}
