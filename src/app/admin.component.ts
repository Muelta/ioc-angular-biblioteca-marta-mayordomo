import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BooksService } from './services/books.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="admin-page">
      <h2>Administració del catàleg</h2>
      <p>Total de llibres carregats actualment: <strong>{{ booksService.books().length }}</strong></p>
      <p>Aquesta vista es carrega sota demanda (<em>lazy loading</em>) en accedir a <code>/admin</code>.</p>
      <a routerLink="/cataleg">Tornar al catàleg</a>
    </section>
  `,
})
export class AdminComponent {
  readonly booksService = inject(BooksService);
}