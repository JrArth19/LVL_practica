import { Routes } from '@angular/router';
import { PrivateLayout } from './layouts/private-layout/private-layout';
import { PublicLayout } from './layouts/public-layout/public-layout';



export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./paginas/login/login').then(m => m.Login),
      },
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
      }
    ]
  },

  {
    path: '',
    component: PrivateLayout,
    children: [

      {
        path: 'dashboard',
        loadComponent: () =>
          import('./paginas/dashboard/dashboard').then(m => m.Dashboard),
      },
      {
        path: 'producto',
        loadComponent: () =>
          import('./paginas/producto/producto').then(m => m.Producto),
      },
      {
        path: 'apps',
        loadComponent: () =>
          import('./paginas/apps/apps').then(m => m.Apps),
      },
      {
        path: 'paginaweb',
        loadComponent: () =>
          import('./paginas/paginaweb/paginaweb').then(m => m.PaginaWeb),
      },
      {
        path: 'paginaweb/administrador',
        loadComponent: () =>
          import('./paginas/paginaweb/administrador/administrador')
            .then(m => m.Administrador),
      },
      {
        path: 'servidores',
        loadComponent: () =>
          import('./paginas/servidores/servidores').then(m => m.Servidores),
      },
      {
        path: 'tienda',
        loadComponent: () =>
          import('./paginas/tienda/tienda').then(m => m.Tienda),
      },
      {
        path: 'ayuda',
        loadComponent: () =>
          import('./paginas/ayuda/ayuda').then(m => m.Ayuda),
      }
    ]
  }
];
