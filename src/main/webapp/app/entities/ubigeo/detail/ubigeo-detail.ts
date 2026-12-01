import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { FormatMediumDatetimePipe } from 'app/shared/date';
import { TranslateDirective } from 'app/shared/language';
import { IUbigeo } from '../ubigeo.model';

@Component({
  selector: 'jhi-ubigeo-detail',
  templateUrl: './ubigeo-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink, FormatMediumDatetimePipe],
})
export class UbigeoDetail {
  readonly ubigeo = input<IUbigeo | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
