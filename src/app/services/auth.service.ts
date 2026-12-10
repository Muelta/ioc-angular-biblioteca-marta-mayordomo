import { Injectable, signal } from '@angular/core';

const AUTH_STORAGE_KEY = 'biblioteca_sessio_activa';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  readonly estaAutenticat = signal<boolean>(this.llegirSessio());
  readonly usuariActual = signal<string | null>(
    this.llegirSessio() ? 'usuari.ioc' : null
  );

  login(usuari: string): void {
    localStorage.setItem(AUTH_STORAGE_KEY, 'true');
    this.estaAutenticat.set(true);
    this.usuariActual.set(usuari.trim() || 'usuari.ioc');
  }

  logout(): void {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    this.estaAutenticat.set(false);
    this.usuariActual.set(null);
  }

  private llegirSessio(): boolean {
    try {
      return localStorage.getItem(AUTH_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  }
}