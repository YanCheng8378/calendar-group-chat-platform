import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IPoll } from '../poll.model';
import { PollService } from '../service/poll.service';

@Injectable({ providedIn: 'root' })
export class PollRoutingResolveService implements Resolve<IPoll | null> {
  constructor(protected service: PollService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IPoll | null | never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((poll: HttpResponse<IPoll>) => {
          if (poll.body) {
            return of(poll.body);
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
