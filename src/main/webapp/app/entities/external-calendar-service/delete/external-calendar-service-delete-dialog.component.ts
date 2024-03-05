import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IExternalCalendarService } from '../external-calendar-service.model';
import { ExternalCalendarServiceService } from '../service/external-calendar-service.service';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';

@Component({
  templateUrl: './external-calendar-service-delete-dialog.component.html',
})
export class ExternalCalendarServiceDeleteDialogComponent {
  externalCalendarService?: IExternalCalendarService;

  constructor(protected externalCalendarServiceService: ExternalCalendarServiceService, protected activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.externalCalendarServiceService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
