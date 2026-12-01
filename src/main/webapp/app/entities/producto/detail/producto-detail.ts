import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { FormatMediumDatetimePipe } from 'app/shared/date';
import { TranslateDirective } from 'app/shared/language';
import { IProducto } from '../producto.model';

@Component({
  selector: 'jhi-producto-detail',
  templateUrl: './producto-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink, FormatMediumDatetimePipe],
})
export class ProductoDetail {
  readonly producto = input<IProducto | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
