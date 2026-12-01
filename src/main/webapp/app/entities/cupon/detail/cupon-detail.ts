import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { TranslateDirective } from 'app/shared/language';
import { ICupon } from '../cupon.model';

@Component({
  selector: 'jhi-cupon-detail',
  templateUrl: './cupon-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink, FormatMediumDatetimePipe, FormatMediumDatePipe],
})
export class CuponDetail {
  readonly cupon = input<ICupon | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
