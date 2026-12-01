import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap/modal';

import { ITEM_DELETED_EVENT } from 'app/config';
import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { IPedidoEstadoHistorial } from '../pedido-estado-historial.model';
import { PedidoEstadoHistorialService } from '../service/pedido-estado-historial.service';

@Component({
  templateUrl: './pedido-estado-historial-delete-dialog.html',
  imports: [TranslateDirective, FormsModule, FontAwesomeModule, AlertError],
})
export class PedidoEstadoHistorialDeleteDialog {
  pedidoEstadoHistorial?: IPedidoEstadoHistorial;

  protected readonly pedidoEstadoHistorialService = inject(PedidoEstadoHistorialService);
  protected readonly activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.pedidoEstadoHistorialService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
