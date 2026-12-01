import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { provideTranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

import { PedidoEstadoHistorialDetail } from './pedido-estado-historial-detail';

describe('PedidoEstadoHistorial Management Detail Component', () => {
  let comp: PedidoEstadoHistorialDetail;
  let fixture: ComponentFixture<PedidoEstadoHistorialDetail>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./pedido-estado-historial-detail').then(m => m.PedidoEstadoHistorialDetail),
              resolve: { pedidoEstadoHistorial: () => of({ id: 6110 }) },
            },
          ],
          withComponentInputBinding(),
        ),
      ],
    });
    const library = TestBed.inject(FaIconLibrary);
    library.addIcons(faArrowLeft);
    library.addIcons(faPencilAlt);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PedidoEstadoHistorialDetail);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load pedidoEstadoHistorial on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', PedidoEstadoHistorialDetail);

      // THEN
      expect(instance.pedidoEstadoHistorial()).toEqual(expect.objectContaining({ id: 6110 }));
    });
  });

  describe('PreviousState', () => {
    it('should navigate to previous state', () => {
      vi.spyOn(globalThis.history, 'back');
      comp.previousState();
      expect(globalThis.history.back).toHaveBeenCalled();
    });
  });
});
