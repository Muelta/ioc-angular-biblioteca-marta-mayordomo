import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Book } from '../../models/book.model';
import { BooksService } from '../../services/books.service';

const FAVORITES_STORAGE_KEY = 'biblioteca_preferits_ids_v1';

@Component({
  selector: 'app-preferits-panel',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="preferits-page">
      <h2>Els meus llibres preferits</h2>

      @if (llibresPreferits().length === 0) {
        <p>Encara no tens cap llibre guardat a preferits.</p>
        <a routerLink="/cataleg">Ves al catàleg per afegir-ne</a>
      } @else {
        <ul class="llista-preferits">
          @for (llibre of llibresPreferits(); track llibre.id) {
            <li>
              <span>
                <strong>{{ llibre.titol }}</strong> ({{ llibre.categoria }})
              </span>
              <div class="accions">
                <button type="button" (click)="veureDetall(llibre)">Detall</button>
                <button type="button" (click)="eliminarPreferit(llibre.id)">Treure</button>
              </div>
            </li>
          }
        </ul>
      }

      @if (llibresDisponiblesPerAfegir().length > 0) {
        <div class="afegir-rapids">
          <h3>Afegir ràpidament des del catàleg</h3>
          <ul>
            @for (llibre of llibresDisponiblesPerAfegir(); track llibre.id) {
              <li>
                <span>{{ llibre.titol }}</span>
                <button type="button" (click)="afegirPreferit(llibre.id)">
                  + Preferit
                </button>
              </li>
            }
          </ul>
        </div>
      }
    </section>
  `,
})
export class PreferitsComponent implements OnInit {
  private readonly booksService = inject(BooksService);
  private readonly router = inject(Router);

  readonly idsPreferits = signal<string[]>(this.carregarIds());

  readonly llibresPreferits = computed<Book[]>(() => {
    const ids = new Set(this.idsPreferits());
    return this.booksService.books().filter((b) => ids.has(String(b.id)));
  });

  readonly llibresDisponiblesPerAfegir = computed<Book[]>(() => {
    const ids = new Set(this.idsPreferits());
    return this.booksService.books().filter((b) => !ids.has(String(b.id)));
  });

  ngOnInit(): void {
    if (this.booksService.books().length === 0) {
      this.booksService.getBooks().subscribe({ error: () => {} });
    }
  }

  afegirPreferit(id: string | number): void {
    const idStr = String(id);
    if (this.idsPreferits().includes(idStr)) return;
    const actualitzats = [...this.idsPreferits(), idStr];
    this.idsPreferits.set(actualitzats);
    this.guardarIds(actualitzats);
  }

  eliminarPreferit(id: string | number): void {
    const idStr = String(id);
    const actualitzats = this.idsPreferits().filter((item) => item !== idStr);
    this.idsPreferits.set(actualitzats);
    this.guardarIds(actualitzats);
  }

  veureDetall(llibre: Book): void {
    this.router.navigate(['/detall', llibre.id]);
  }

  private carregarIds(): string[] {
    try {
      const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return [];
    }
  }

  private guardarIds(ids: string[]): void {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
    } catch {
    
    }
  }
}