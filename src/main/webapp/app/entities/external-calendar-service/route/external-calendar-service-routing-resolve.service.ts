import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IExternalCalendarService } from '../external-calendar-service.model';
import { ExternalCalendarServiceService } from '../service/external-calendar-service.service';

@Injectable({ providedIn: 'root' })
export class ExternalCalendarServiceRoutingResolveService implements Resolve<IExternalCalendarService | null> {
  constructor(protected service: ExternalCalendarServiceService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IExternalCalendarService | null | never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((externalCalendarService: HttpResponse<IExternalCalendarService>) => {
          if (externalCalendarService.body) {
            return of(externalCalendarService.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(null);
  }
}
