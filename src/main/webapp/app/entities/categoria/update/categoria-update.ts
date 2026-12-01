import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable, finalize, map } from 'rxjs';

import { AlertError } from 'app/shared/alert';
import { TranslateDirective } from 'app/shared/language';
import { ICategoria } from '../categoria.model';
import { CategoriaService } from '../service/categoria.service';

import { CategoriaFormGroup, CategoriaFormService } from './categoria-form.service';

@Component({
  selector: 'jhi-categoria-update',
  templateUrl: './categoria-update.html',
  imports: [TranslateDirective, FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class CategoriaUpdate implements OnInit {
  readonly isSaving = signal(false);
  categoria: ICategoria | null = null;

  categoriasSharedCollection = signal<ICategoria[]>([]);

  protected categoriaService = inject(CategoriaService);
  protected categoriaFormService = inject(CategoriaFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: CategoriaFormGroup = this.categoriaFormService.createCategoriaFormGroup();

  compareCategoria = (o1: ICategoria | null, o2: ICategoria | null): boolean => this.categoriaService.compareCategoria(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ categoria }) => {
      this.categoria = categoria;
      if (categoria) {
        this.updateForm(categoria);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const categoria = this.categoriaFormService.getCategoria(this.editForm);
    if (categoria.id === null) {
      this.subscribeToSaveResponse(this.categoriaService.create(categoria));
    } else {
      this.subscribeToSaveResponse(this.categoriaService.update(categoria));
    }
  }

  protected subscribeToSaveResponse(result: Observable<ICategoria | null>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving.set(false);
  }

  protected updateForm(categoria: ICategoria): void {
    this.categoria = categoria;
    this.categoriaFormService.resetForm(this.editForm, categoria);

    this.categoriasSharedCollection.update(categorias =>
      this.categoriaService.addCategoriaToCollectionIfMissing<ICategoria>(categorias, categoria.padre),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.categoriaService
      .query()
      .pipe(map((res: HttpResponse<ICategoria[]>) => res.body ?? []))
      .pipe(
        map((categorias: ICategoria[]) =>
          this.categoriaService.addCategoriaToCollectionIfMissing<ICategoria>(categorias, this.categoria?.padre),
        ),
      )
      .subscribe((categorias: ICategoria[]) => this.categoriasSharedCollection.set(categorias));
  }
}
