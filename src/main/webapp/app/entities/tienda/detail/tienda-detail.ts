import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { FormatMediumDatetimePipe } from 'app/shared/date';
import { TranslateDirective } from 'app/shared/language';
import { ITienda } from '../tienda.model';

@Component({
  selector: 'jhi-tienda-detail',
  templateUrl: './tienda-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink, FormatMediumDatetimePipe],
})
export class TiendaDetail {
  readonly tienda = input<ITienda | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
