import { Routes } from '@angular/router';
import { CatalegPageComponent } from './pages/cataleg-page/cataleg-page.component';
import { FormulariCercaComponent } from './components/formulari-cerca/formulari-cerca.component';
import { PreferitsComponent } from './components/preferits-panel/preferits-panel.component';

import { DetallElementComponent } from './pages/detall-element/detall-element.component';
import { LoginComponent } from './pages/login/login.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'cataleg', pathMatch: 'full' },
    
    {
        path: 'cataleg',
        component: CatalegPageComponent,
        title: 'Catàleg de llibres',
        data: { breadcrumb: 'Catàleg' },
    },

    {
        path: 'cerca',
        component: FormulariCercaComponent,
        title: 'Cerca avançada',
        data: { breadcrumb: 'Cerca' },
    },

    {
        path: 'detall/:id',
        component: DetallElementComponent,
        title: 'Detall del llibre',
        data: { breadcrumb: 'Detall' },
    },

    {
        path: 'login',
        component: LoginComponent,
        title: 'Accés',
        data: { breadcrumb: 'Accés' },
    },

    {
        path: 'preferits',
        component: PreferitsComponent,
        title: 'Els meus preferits',
        data: { breadcrumb: 'Preferits' },
        canActivate: [authGuard],
    },

    {
        path: 'admin',
        loadComponent: () =>
        import('./admin.component').then((m) => m.AdminComponent),
        title: 'Administració',
        data: { breadcrumb: 'Administració' },
    },

    { path: '**', redirectTo: 'cataleg' },
    ];