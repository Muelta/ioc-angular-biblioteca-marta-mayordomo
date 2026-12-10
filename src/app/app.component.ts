import { Routes } from '@angular/router';
import { Book } from './models/book.model';
import { BooksService } from './services/books.service';
import { LlistaElementsComponent } from './components/llista-elements/llista-elements.component';
import { FiltreLlibresComponent, FiltreLlibresValue } from './components/filtre-llibres/filtre-llibres.component';
import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { BreadcrumbComponent } from './components/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    BreadcrumbComponent,
  ],
  styleUrl: '../app/components/app.component.scss',
  template: `
    <header class="capcalera">
      <h1>{{ appName }}</h1>
      <nav class="menu-principal" aria-label="Navegació principal">
        <a routerLink="/cataleg" routerLinkActive="actiu">Catàleg</a>
        <a routerLink="/cerca" routerLinkActive="actiu">Cerca</a>
        <a routerLink="/preferits" routerLinkActive="actiu">Preferits</a>
        <a routerLink="/admin" routerLinkActive="actiu">Administració</a>
        <a routerLink="/login" routerLinkActive="actiu">Accés</a>
      </nav>
    </header>

    <app-breadcrumb />

    <main>
      <router-outlet />
    </main>
  `,
})
export class App {
  protected readonly title = signal('ioc-angular-biblioteca-marta-mayordomo');
  public readonly appName = 'La Meva Biblioteca';
}