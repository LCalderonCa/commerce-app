import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faArrowLeft, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { provideTranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

import { DatoFacturacionDetail } from './dato-facturacion-detail';

describe('DatoFacturacion Management Detail Component', () => {
  let comp: DatoFacturacionDetail;
  let fixture: ComponentFixture<DatoFacturacionDetail>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideTranslateService(),
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./dato-facturacion-detail').then(m => m.DatoFacturacionDetail),
              resolve: { datoFacturacion: () => of({ id: 24689 }) },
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
    fixture = TestBed.createComponent(DatoFacturacionDetail);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('should load datoFacturacion on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', DatoFacturacionDetail);

      // THEN
      expect(instance.datoFacturacion()).toEqual(expect.objectContaining({ id: 24689 }));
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
