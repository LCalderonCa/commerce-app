import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { TranslateDirective } from 'app/shared/language';
import { IPersona } from '../persona.model';

@Component({
  selector: 'jhi-persona-detail',
  templateUrl: './persona-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink, FormatMediumDatetimePipe, FormatMediumDatePipe],
})
export class PersonaDetail {
  readonly persona = input<IPersona | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
