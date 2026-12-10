import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section class="login-page">
      <h2>Accés a la biblioteca</h2>

      @if (authService.estaAutenticat()) {
        <p>Sessió iniciada com a <strong>{{ authService.usuariActual() }}</strong>.</p>
        <button type="button" (click)="tancarSessio()">Tancar sessió</button>
      } @else {
        <form [formGroup]="formulari" (ngSubmit)="entrar()">
          <div>
            <label for="usuari">Usuari</label>
            <input id="usuari" type="text" formControlName="usuari" />
          </div>

          <div>
            <label for="contrasenya">Contrasenya</label>
            <input id="contrasenya" type="password" formControlName="contrasenya" />
          </div>

          <button type="submit" [disabled]="formulari.invalid">Iniciar sessió</button>
        </form>
      }
    </section>
  `,
})
export class LoginComponent {
  readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly formulari = new FormGroup({
    usuari: new FormControl('marta.ioc', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    contrasenya: new FormControl('1234', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(4)],
    }),
  });

  entrar(): void {
    if (this.formulari.invalid) {
      this.formulari.markAllAsTouched();
      return;
    }

    const { usuari } = this.formulari.getRawValue();
    this.authService.login(usuari);

    const destinacio = this.route.snapshot.queryParamMap.get('returnUrl') || '/preferits';
    this.router.navigateByUrl(destinacio);
  }

  tancarSessio(): void {
    this.authService.logout();
  }
}