import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { FormatMediumDatetimePipe } from 'app/shared/date';
import { TranslateDirective } from 'app/shared/language';
import { IInventario } from '../inventario.model';

@Component({
  selector: 'jhi-inventario-detail',
  templateUrl: './inventario-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink, FormatMediumDatetimePipe],
})
export class InventarioDetail {
  readonly inventario = input<IInventario | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
