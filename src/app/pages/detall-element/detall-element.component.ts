import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Book } from '../../models/book.model';
import { BooksService } from '../../services/books.service';

type DetallTab = 'detall' | 'lectura' | 'sinopsi';

@Component({
  selector: 'app-detall-element',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="detall-page">
      <div class="accions-superiors">
        <a routerLink="/cataleg">← Tornar al catàleg</a>
        <button type="button" (click)="anarACerca()">Cercar similars</button>
      </div>

      @if (carregant()) {
        <p>Carregant informació del llibre...</p>
      } @else if (llibre(); as item) {
        <h2>{{ item.titol }}</h2>

        <nav class="pestanyes" aria-label="Seccions del detall">
          <button
            type="button"
            [class.activa]="pestanyaActiva() === 'detall'"
            (click)="seleccionarPestanya('detall')"
          >
            Detall
          </button>
          <button
            type="button"
            [class.activa]="pestanyaActiva() === 'lectura'"
            (click)="seleccionarPestanya('lectura')"
          >
            Lectura i dades
          </button>
          <button
            type="button"
            [class.activa]="pestanyaActiva() === 'sinopsi'"
            (click)="seleccionarPestanya('sinopsi')"
          >
            Descripció
          </button>
        </nav>

        @switch (pestanyaActiva()) {
          @case ('lectura') {
            <div class="contingut-pestanya">
              <p><strong>Estat de lectura:</strong> {{ item.estat }}</p>
              <p><strong>Pàgines:</strong> {{ item.pagines }}</p>
              <p><strong>Any de publicació:</strong> {{ item.anyPublicacio }}</p>
            </div>
          }
          @case ('sinopsi') {
            <div class="contingut-pestanya">
              <p><strong>Resum / descripció:</strong></p>
              <p>{{ item.descripcio }}</p>
            </div>
          }
          @default {
            <div class="contingut-pestanya">
              <p><strong>ID:</strong> {{ item.id }}</p>
              <p><strong>Títol:</strong> {{ item.titol }}</p>
              <p><strong>Categoria:</strong> {{ item.categoria }}</p>
              <p><strong>Destacat:</strong> {{ item.destacat ? 'Sí' : 'No' }}</p>
            </div>
          }
        }
      } @else {
        <p>No s'ha trobat cap llibre amb l'identificador "{{ idActual() }}".</p>
      }
    </section>
  `,
  styles: `
    .accions-superiors {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .pestanyes {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin: 1rem 0 1.25rem;
    }

    .pestanyes button.activa {
      background: #4a2948;
      border-color: #d6c5f0;
      outline: 2px solid #d6c5f0;
    }

    .contingut-pestanya {
      padding-top: 0.5rem;
    }
  `,
})
export class DetallElementComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly booksService = inject(BooksService);

  readonly idActual = signal<string>('');
  readonly carregant = signal<boolean>(false);
  readonly pestanyaActiva = signal<DetallTab>('detall');

  readonly llibre = computed<Book | undefined>(() => {
    const id = this.idActual();
    return this.booksService.books().find((b) => String(b.id) === id);
  });

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.idActual.set(params.get('id') ?? '');
    });

    this.route.queryParamMap.subscribe((queryParams) => {
      const tab = queryParams.get('tab');
      if (tab === 'lectura' || tab === 'sinopsi' || tab === 'detall') {
        this.pestanyaActiva.set(tab);
      } else {
        this.pestanyaActiva.set('detall');
      }
    });

    if (this.booksService.books().length === 0) {
      this.carregant.set(true);
      this.booksService.getBooks().subscribe({
        next: () => this.carregant.set(false),
        error: () => this.carregant.set(false),
      });
    }
  }

  seleccionarPestanya(tab: DetallTab): void {
    this.pestanyaActiva.set(tab);
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge',
    });
  }

  anarACerca(): void {
    const categoria = this.llibre()?.categoria ?? '';
    void this.router.navigate(['/cerca'], {
      queryParams: categoria ? { categoria } : undefined,
    });
  }
}