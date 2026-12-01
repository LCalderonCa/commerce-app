import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { FormatMediumDatetimePipe } from 'app/shared/date';
import { TranslateDirective } from 'app/shared/language';
import { IMedioContacto } from '../medio-contacto.model';

@Component({
  selector: 'jhi-medio-contacto-detail',
  templateUrl: './medio-contacto-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink, FormatMediumDatetimePipe],
})
export class MedioContactoDetail {
  readonly medioContacto = input<IMedioContacto | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
