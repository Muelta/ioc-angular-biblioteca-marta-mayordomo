import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Book } from '../../models/book.model';
import { BooksService } from '../../services/books.service';
import { LlistaElementsComponent } from '../llista-elements/llista-elements.component';

@Component({
  selector: 'app-formulari-cerca',
  standalone: true,
  imports: [ReactiveFormsModule, LlistaElementsComponent],
  template: `
    <section class="cerca-page">
      <h2>Cerca avançada</h2>

      <form [formGroup]="formulari" (ngSubmit)="cercar()">
        <div>
          <label for="terme">Paraula clau (títol, categoria o descripció)</label>
          <input
            id="terme"
            type="text"
            formControlName="text"
            placeholder="Ex. Angular, Història..."
          />
        </div>

        <div>
          <label for="categoria">Categoria</label>
          <select id="categoria" formControlName="categoria">
            <option value="">Totes les categories</option>
            @for (cat of categories(); track cat) {
              <option [value]="cat">{{ cat }}</option>
            }
          </select>
        </div>

        <button type="submit">Cercar</button>
        <button type="button" (click)="netejar()">Netejar</button>
      </form>

      <p class="resum">Resultats trobats: <strong>{{ resultats().length }}</strong></p>

      <app-llista-elements
        [llibres]="resultats()"
        (llibreSeleccionat)="veureDetall($event)"
      />
    </section>
  `,
})
export class FormulariCercaComponent implements OnInit {
  private readonly booksService = inject(BooksService);
  private readonly router = inject(Router);

  readonly filtreActiu = signal<{ text: string; categoria: string }>({
    text: '',
    categoria: '',
  });

  readonly formulari = new FormGroup({
    text: new FormControl('', { nonNullable: true }),
    categoria: new FormControl('', { nonNullable: true }),
  });

  readonly categories = computed<string[]>(() => {
    const llibres = this.booksService.books();
    return [...new Set(llibres.map((b) => b.categoria).filter(Boolean))];
  });

  readonly resultats = computed<Book[]>(() => {
    const { text, categoria } = this.filtreActiu();
    const textNet = text.toLowerCase().trim();

    return this.booksService.books().filter((llibre) => {
      const coincideixText =
        !textNet ||
        llibre.titol.toLowerCase().includes(textNet) ||
        llibre.categoria.toLowerCase().includes(textNet) ||
        llibre.descripcio.toLowerCase().includes(textNet);

      const coincideixCategoria = !categoria || llibre.categoria === categoria;

      return coincideixText && coincideixCategoria;
    });
  });

  ngOnInit(): void {
    if (this.booksService.books().length === 0) {
      this.booksService.getBooks().subscribe({ error: () => {} });
    }
  }

  cercar(): void {
    const { text, categoria } = this.formulari.getRawValue();
    this.filtreActiu.set({ text, categoria });
  }

  netejar(): void {
    this.formulari.reset({ text: '', categoria: '' });
    this.filtreActiu.set({ text: '', categoria: '' });
  }

  veureDetall(llibre: Book): void {
    this.router.navigate(['/detall', llibre.id]);
  }
}