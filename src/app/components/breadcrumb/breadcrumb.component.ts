import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';

export interface BreadcrumbItem {
  label: string;
  url: string;
}

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav aria-label="Fil d'Ariadna" class="breadcrumb">
      <a routerLink="/cataleg">Inici</a>
      @for (item of breadcrumbs(); track item.url; let last = $last) {
        <span class="separador"> / </span>
        @if (last) {
          <span aria-current="page" class="actual">{{ item.label }}</span>
        } @else {
          <a [routerLink]="item.url">{{ item.label }}</a>
        }
      }
    </nav>
  `,
})
export class BreadcrumbComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  readonly breadcrumbs = signal<BreadcrumbItem[]>([]);

  ngOnInit(): void {
    this.actualitzarBreadcrumbs();
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => this.actualitzarBreadcrumbs());
  }

  private actualitzarBreadcrumbs(): void {
    const items: BreadcrumbItem[] = [];
    let rutaActual: ActivatedRoute | null = this.activatedRoute.root;
    let urlAcumulada = '';

    while (rutaActual) {
      const segments = rutaActual.snapshot.url.map((s) => s.path);
      if (segments.length > 0) {
        urlAcumulada += `/${segments.join('/')}`;
      }

      const etiqueta = rutaActual.snapshot.data['breadcrumb'] as string | undefined;
      const id = rutaActual.snapshot.paramMap.get('id');

      if (etiqueta && urlAcumulada) {
        if (id && items.length === 0) {
          items.push({ label: 'Catàleg', url: '/cataleg' });
        }
        items.push({
          label: id ? `${etiqueta} #${id}` : etiqueta,
          url: urlAcumulada,
        });
      }

      rutaActual = rutaActual.firstChild;
    }

    this.breadcrumbs.set(items);
  }
}