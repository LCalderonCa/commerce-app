import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { FormatMediumDatetimePipe } from 'app/shared/date';
import { TranslateDirective } from 'app/shared/language';
import { IPedidoDetalle } from '../pedido-detalle.model';

@Component({
  selector: 'jhi-pedido-detalle-detail',
  templateUrl: './pedido-detalle-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink, FormatMediumDatetimePipe],
})
export class PedidoDetalleDetail {
  readonly pedidoDetalle = input<IPedidoDetalle | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
