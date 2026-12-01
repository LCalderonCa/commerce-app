import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert, AlertError } from 'app/shared/alert';
import { FormatMediumDatetimePipe } from 'app/shared/date';
import { TranslateDirective } from 'app/shared/language';
import { IProductoImagen } from '../producto-imagen.model';

@Component({
  selector: 'jhi-producto-imagen-detail',
  templateUrl: './producto-imagen-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, TranslateDirective, RouterLink, FormatMediumDatetimePipe],
})
export class ProductoImagenDetail {
  readonly productoImagen = input<IProductoImagen | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
