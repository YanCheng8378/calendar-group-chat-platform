import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { ExternalCalendarServiceFormService, ExternalCalendarServiceFormGroup } from './external-calendar-service-form.service';
import { IExternalCalendarService } from '../external-calendar-service.model';
import { ExternalCalendarServiceService } from '../service/external-calendar-service.service';
import { ServiceType } from 'app/entities/enumerations/service-type.model';

@Component({
  selector: 'jhi-external-calendar-service-update',
  templateUrl: './external-calendar-service-update.component.html',
})
export class ExternalCalendarServiceUpdateComponent implements OnInit {
  isSaving = false;
  externalCalendarService: IExternalCalendarService | null = null;
  serviceTypeValues = Object.keys(ServiceType);

  editForm: ExternalCalendarServiceFormGroup = this.externalCalendarServiceFormService.createExternalCalendarServiceFormGroup();

  constructor(
    protected externalCalendarServiceService: ExternalCalendarServiceService,
    protected externalCalendarServiceFormService: ExternalCalendarServiceFormService,
    protected activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ externalCalendarService }) => {
      this.externalCalendarService = externalCalendarService;
      if (externalCalendarService) {
        this.updateForm(externalCalendarService);
      }
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const externalCalendarService = this.externalCalendarServiceFormService.getExternalCalendarService(this.editForm);
    if (externalCalendarService.id !== null) {
      this.subscribeToSaveResponse(this.externalCalendarServiceService.update(externalCalendarService));
    } else {
      this.subscribeToSaveResponse(this.externalCalendarServiceService.create(externalCalendarService));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IExternalCalendarService>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(externalCalendarService: IExternalCalendarService): void {
    this.externalCalendarService = externalCalendarService;
    this.externalCalendarServiceFormService.resetForm(this.editForm, externalCalendarService);
  }
}
