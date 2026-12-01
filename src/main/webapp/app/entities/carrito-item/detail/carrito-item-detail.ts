import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { FormatMediumDatetimePipe } from 'app/shared/date';
import { TranslateDirective } from 'app/shared/language';
import { ICarritoItem } from '../carrito-item.model';

@Component({
  selector: 'jhi-carrito-item-detail',
  templateUrl: './carrito-item-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink, FormatMediumDatetimePipe],
})
export class CarritoItemDetail {
  readonly carritoItem = input<ICarritoItem | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
