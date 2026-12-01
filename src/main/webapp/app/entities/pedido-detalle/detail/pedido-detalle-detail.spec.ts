import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { provideTranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

import { PedidoDetalleDetail } from './pedido-detalle-detail';

describe('PedidoDetalle Management Detail Component', () => {
  let comp: PedidoDetalleDetail;
  let fixture: ComponentFixture<PedidoDetalleDetail>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./pedido-detalle-detail').then(m => m.PedidoDetalleDetail),
              resolve: { pedidoDetalle: () => of({ id: 17906 }) },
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
    fixture = TestBed.createComponent(PedidoDetalleDetail);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load pedidoDetalle on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', PedidoDetalleDetail);

      // THEN
      expect(instance.pedidoDetalle()).toEqual(expect.objectContaining({ id: 17906 }));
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
